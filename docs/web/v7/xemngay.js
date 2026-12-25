/* Bộ tính lịch lichxua.com. Âm lịch theo thuật toán Hồ Ngọc Đức, múi giờ 7; bảng tra xuất từ bản PHP. */
var XN = (function (DL) {
  'use strict';
  var F = Math.floor, PI = Math.PI, TZ = 7, S = Math.sin;
  var CAN = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý'];
  var CHI = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'];
  var THU = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
  var TIET = ['Xuân phân', 'Thanh minh', 'Cốc vũ', 'Lập hạ', 'Tiểu mãn', 'Mang chủng', 'Hạ chí', 'Tiểu thử', 'Đại thử', 'Lập thu', 'Xử thử', 'Bạch lộ',
    'Thu phân', 'Hàn lộ', 'Sương giáng', 'Lập đông', 'Tiểu tuyết', 'Đại tuyết', 'Đông chí', 'Tiểu hàn', 'Đại hàn', 'Lập xuân', 'Vũ thủy', 'Kinh trập'];
  var TIET_THANG = [2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 1, 1, 2];
  var TRUC = ['Kiến', 'Trừ', 'Mãn', 'Bình', 'Định', 'Chấp', 'Phá', 'Nguy', 'Thành', 'Thu', 'Khai', 'Bế'];
  var LUC_DIEU = ['Đại An', 'Lưu Niên', 'Tốc Hỷ', 'Xích Khẩu', 'Tiểu Cát', 'Không Vong'];
  var SAO = ['Giác', 'Cang', 'Đê', 'Phòng', 'Tâm', 'Vĩ', 'Cơ', 'Đẩu', 'Ngưu', 'Nữ', 'Hư', 'Nguy', 'Thất', 'Bích', 'Khuê', 'Lâu', 'Vị', 'Mão', 'Tất', 'Chủy', 'Sâm',
    'Tỉnh', 'Quỷ', 'Liễu', 'Tinh', 'Trương', 'Dực', 'Chẩn'];
  var GIO = ['110100101100', '001101001011', '110011010010', '101100110100', '001011001101', '010010110011'];
  // 12 thần luân phiên từ Thanh Long; H = hoàng đạo
  var THAN = ['Thanh Long', 'Minh Đường', 'Thiên Hình', 'Chu Tước', 'Kim Quỹ', 'Thiên Đức', 'Bạch Hổ', 'Ngọc Đường', 'Thiên Lao', 'Nguyên Vũ', 'Tư Mệnh', 'Câu Trận'];
  var TRUNG_TANG = [[0, 6], [1, 7], [4, 5], [2, 8], [3, 9], [5, 4], [6, 0], [7, 1], [5], [8, 2], [9, 3], [4]];
  var LE = [['d', 1, 1, 'Tết Dương lịch', 1], ['d', 14, 2, 'Lễ Tình nhân'], ['d', 8, 3, 'Quốc tế Phụ nữ'], ['d', 30, 4, 'Ngày Giải phóng miền Nam', 1], ['d', 1, 5, 'Quốc tế Lao động', 1],
    ['d', 1, 6, 'Quốc tế Thiếu nhi'], ['d', 27, 7, 'Ngày Thương binh Liệt sĩ'], ['d', 2, 9, 'Quốc khánh', 1], ['d', 20, 10, 'Ngày Phụ nữ Việt Nam'], ['d', 20, 11, 'Ngày Nhà giáo Việt Nam'],
    ['d', 25, 12, 'Giáng sinh'], ['a', 1, 1, 'Mùng 1 Tết Nguyên Đán', 1], ['a', 2, 1, 'Mùng 2 Tết', 1], ['a', 3, 1, 'Mùng 3 Tết', 1], ['a', 10, 1, 'Vía Thần Tài'], ['a', 15, 1, 'Rằm tháng Giêng'],
    ['a', 3, 3, 'Tết Hàn thực'], ['a', 10, 3, 'Giỗ Tổ Hùng Vương', 1], ['a', 15, 4, 'Lễ Phật Đản'], ['a', 5, 5, 'Tết Đoan Ngọ'], ['a', 15, 7, 'Lễ Vu Lan'], ['a', 15, 8, 'Tết Trung Thu'],
    ['a', 23, 12, 'Ông Công ông Táo']];

  function mod(a, n) { return ((a % n) + n) % n; }

  function jd(d, m, y) {
    var a = F((14 - m) / 12), yy = y + 4800 - a, mm = m + 12 * a - 3;
    var j = d + F((153 * mm + 2) / 5) + 365 * yy + F(yy / 4) - F(yy / 100) + F(yy / 400) - 32045;
    return j < 2299161 ? d + F((153 * mm + 2) / 5) + 365 * yy + F(yy / 4) - 32083 : j;
  }
  function tuJd(j) {
    var a, b, c;
    if (j > 2299160) { a = j + 32044; b = F((4 * a + 3) / 146097); c = a - F(b * 146097 / 4); } else { b = 0; c = j + 32082; }
    var d = F((4 * c + 3) / 1461), e = c - F(1461 * d / 4), m = F((5 * e + 2) / 153);
    return { d: e - F((153 * m + 2) / 5) + 1, m: m + 3 - 12 * F(m / 10), y: b * 100 + d - 4800 + F(m / 10) };
  }
  function hopLe(d, m, y) {
    if (!(d >= 1 && m >= 1 && m <= 12 && y >= 1 && y <= 9999)) return false;
    return d <= [31, (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0 ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m - 1];
  }

  var nhoNM = {};
  function soc(k) {
    if (nhoNM[k] !== undefined) return nhoNM[k];
    var t = k / 1236.85, t2 = t * t, t3 = t2 * t, r = PI / 180;
    var j = 2415020.75933 + 29.53058868 * k + 0.0001178 * t2 - 0.000000155 * t3;
    j += 0.00033 * S((166.56 + 132.87 * t - 0.009173 * t2) * r);
    var m = 359.2242 + 29.10535608 * k - 0.0000333 * t2 - 0.00000347 * t3;
    var p = 306.0253 + 385.81691806 * k + 0.0107306 * t2 + 0.00001236 * t3;
    var f = 21.2964 + 390.67050646 * k - 0.0016528 * t2 - 0.00000239 * t3;
    var c = (0.1734 - 0.000393 * t) * S(m * r) + 0.0021 * S(2 * r * m);
    c -= 0.4068 * S(p * r) - 0.0161 * S(r * 2 * p);
    c -= 0.0004 * S(r * 3 * p);
    c += 0.0104 * S(r * 2 * f) - 0.0051 * S(r * (m + p));
    c -= 0.0074 * S(r * (m - p)) - 0.0004 * S(r * (2 * f + m));
    c -= 0.0004 * S(r * (2 * f - m)) + 0.0006 * S(r * (2 * f + p));
    c += 0.0010 * S(r * (2 * f - p)) + 0.0005 * S(r * (2 * p + m));
    var dt = t < -11 ? 0.001 + 0.000839 * t + 0.0002261 * t2 - 0.00000845 * t3 - 0.000000081 * t * t3 : -0.000278 + 0.000265 * t + 0.000262 * t2;
    return (nhoNM[k] = F(j + c - dt + 0.5 + TZ / 24));
  }
  function kinhDo(n) {
    var t = (n - 0.5 - TZ / 24 - 2451545) / 36525, t2 = t * t, r = PI / 180;
    var m = 357.52910 + 35999.05030 * t - 0.0001559 * t2 - 0.00000048 * t * t2;
    var l = 280.46645 + 36000.76983 * t + 0.0003032 * t2;
    l += (1.914600 - 0.004817 * t - 0.000014 * t2) * S(r * m) + (0.019993 - 0.000101 * t) * S(r * 2 * m) + 0.000290 * S(r * 3 * m);
    l = l - 0.00569 - 0.00478 * S((125.04 - 1934.136 * t) * r);
    return mod(l, 360);
  }
  function thang11(y) {
    var k = F((jd(31, 12, y) - 2415021) / 29.530588853), n = soc(k);
    return F(kinhDo(n) / 30) >= 9 ? soc(k - 1) : n;
  }
  function viTriNhuan(a11) {
    var k = F((a11 - 2415021.076998695) / 29.530588853 + 0.5), i = 1, truoc, arc = F(kinhDo(soc(k + 1)) / 30);
    do { truoc = arc; i++; arc = F(kinhDo(soc(k + i)) / 30); } while (arc !== truoc && i < 14);
    return i - 1;
  }
  function amTuJd(n, y) {
    var k = F((n - 2415021.076998695) / 29.530588853), dau = soc(k + 1);
    if (dau > n) dau = soc(k);
    if (dau > n) dau = soc(k - 1); // ước lượng k lệch 1 tuần trăng (7/5/2054, 9/4/2062): bản PHP ra ngày 0
    var a = thang11(y), b = a, ny;
    if (a >= dau) { ny = y; a = thang11(y - 1); } else { ny = y + 1; b = thang11(y + 1); }
    var diff = F((dau - a) / 29), nhuan = 0, m = diff + 11;
    if (b - a > 365) { var v = viTriNhuan(a); if (diff >= v) { m = diff + 10; if (diff === v) nhuan = 1; } }
    if (m > 12) m -= 12;
    if (m >= 11 && diff < 4) ny--;
    return { d: n - dau + 1, m: m, y: ny, nhuan: nhuan };
  }
  function sangAm(d, m, y) { return amTuJd(jd(d, m, y), y); }
  /* Âm → dương. Trả null nếu ngày âm không tồn tại (kiểm bằng cách đổi ngược). */
  function sangDuong(d, m, y, nhuan) {
    nhuan = nhuan ? 1 : 0;
    if (!(d >= 1 && d <= 30 && m >= 1 && m <= 12)) return null;
    var a = m < 11 ? thang11(y - 1) : thang11(y), b = m < 11 ? thang11(y) : thang11(y + 1);
    var k = F(0.5 + (a - 2415021.076998695) / 29.530588853), off = m - 11;
    if (off < 0) off += 12;
    if (b - a > 365) { var v = viTriNhuan(a); if (nhuan || off >= v) off++; }
    var r = tuJd(soc(k + off) + d - 1), l = sangAm(r.d, r.m, r.y);
    return l.d === d && l.m === m && l.y === y && l.nhuan === nhuan ? r : null;
  }
  function thangNhuan(y) {
    for (var m = 1; m <= 12; m++) if (sangDuong(1, m, y, 1)) return m;
    return 0;
  }
  function canChi(c, h) { return CAN[mod(c, 10)] + ' ' + CHI[mod(h, 12)]; }
  function canChiNam(y) { return canChi(y + 6, y + 8); }
  function napAm(c, h) { for (var i = 0; i < 60; i++) if (i % 10 === c && i % 12 === h) return DL.napAm[F(i / 2)]; return ''; }
  function hanh(s) { return s.split(' ').pop(); }
  function menhNam(y) { var s = napAm(mod(y + 6, 10), mod(y + 8, 12)); return { ten: s, hanh: hanh(s) }; }
  function gio(i) { return (i * 2 + 23) % 24 + '-' + (i * 2 + 1) % 24; }

  function kyNgay(al, c, h) {
    var o = [], K = DL.ky;
    function them(t, tr) { o.push({ ten: t, tranh: tr }); }
    if (al.d === 5 || al.d === 14 || al.d === 23) them('Nguyệt kỵ', ['cầu tài', 'xuất hành', 'cưới hỏi', 'nhập trạch', 'cất nóc', 'hạ móng']);
    if ([3, 7, 13, 18, 22, 27].indexOf(al.d) >= 0) them('Tam nương', ['khởi sự', 'cưới hỏi', 'xuất hành', 'việc lớn']);
    if (K.duongCong[al.m].indexOf(al.d) >= 0) them('Dương Công kỵ nhật', ['mọi việc lớn']);
    if (K.vangVong[al.m] === h) them('Vãng Vong', ['xuất hành', 'cưới hỏi', 'cầu mưu']);
    if (K.thienHoa[al.m] === h) them('Thiên hỏa', ['lợp nhà', 'mở đường', 'cất nhà']);
    if (K.diaHoa[al.m] === h) them('Địa hỏa', ['trồng cây', 'động thổ']);
    if (K.hoaTai[al.m] === h) them('Hỏa tai', ['việc nhà cửa', 'việc bếp lửa']);
    if (K.thienCuong[al.m] === h) them('Thiên Cường', ['việc lớn', 'khởi sự']);
    if (al.m <= 9 && [11, 2, 8][F((al.m - 1) / 3)] === h) them('Thổ cấm', ['động thổ', 'đào giếng', 'chôn cất']);
    if (TRUNG_TANG[al.m - 1].indexOf(c) >= 0) them('Trùng tang/Trùng phục', ['cưới hỏi', 'ma chay', 'cải táng']);
    return o;
  }
  function suKien(d, m, al, n) {
    var o = [];
    LE.forEach(function (e) { if (e[0] === 'd' ? e[1] === d && e[2] === m : !al.nhuan && e[1] === al.d && e[2] === al.m) o.push({ ten: e[3], nghi: !!e[4] }); });
    if (d === 24 && m === 11 && tuJd(n).y >= 2026) o.push({ ten: 'Ngày Văn hóa Việt Nam', nghi: true });
    if (d === 27 && m === 7 && tuJd(n).y >= 2027) o.forEach(function (s) { if (s.ten === 'Ngày Thương binh Liệt sĩ') s.nghi = true; });
    if (al.m === 12 && al.d >= 29) { var mai = tuJd(n + 1), l = sangAm(mai.d, mai.m, mai.y); if (l.m === 1) o.push({ ten: 'Giao thừa', nghi: true }); }
    if (al.d === 1 && !o.length) o.push({ ten: 'Mùng 1 âm lịch', nghi: false });
    if (al.d === 15 && !o.length) o.push({ ten: 'Ngày rằm', nghi: false });
    return o;
  }

  function ngay(d, m, y) {
    var n = jd(d, m, y), al = amTuJd(n, y), c = mod(n + 9, 10), h = mod(n + 1, 12), hm = mod(al.m + 1, 12);
    var tiet = F(kinhDo(n + 1) / 15), sao = SAO[mod(n + 11, 28)], na = napAm(c, h), i, p = GIO[h % 6], hd = [];
    for (i = 0; i < 12; i++) if (p[i] === '1') hd.push({ chi: CHI[i], gio: gio(i) });
    var than = THAN[mod(h - mod((al.m - 1) * 2, 12), 12)], tm = TIET_THANG[tiet], tr = mod(h - (tm + 1) % 12, 12), dc = DL.dongCong[tm][tr];
    if (typeof dc !== 'string') dc = dc[c + ',' + h] || dc.m;
    var ln = mod(al.m - 1 + al.d - 1, 6), x = mod(h + 6, 12), s = DL.sao[sao];
    return {
      d: d, m: m, y: y, jd: n, thu: THU[mod(n + 1, 7)], thuSo: mod(n + 1, 7), al: al, can: c, chi: h,
      canChi: { ngay: canChi(c, h), thang: canChi(al.y * 12 + al.m + 3, al.m + 1) + (al.nhuan ? ' nhuận' : ''), nam: canChiNam(al.y) },
      tiet: TIET[tiet], gioDau: CAN[mod((n - 1) * 2, 10)] + ' Tý', gioHD: hd, truc: TRUC[mod(h - hm, 12)], sao: sao, saoLoai: s.rating, saoCon: s.animal, saoY: s.summary,
      lucDieu: LUC_DIEU[(al.m + al.d - 2) % 6], lucDieuY: DL.lucDieu[LUC_DIEU[(al.m + al.d - 2) % 6]], than: than, hoangDao: DL.hoangDao[al.m][h] !== undefined,
      napAm: na, hanh: hanh(na), xung: CHI[x], tuoiXung: [canChi(c + 2, x), canChi(c + 8, x)],
      dongCong: { thang: tm, truc: TRUC[tr], muc: dc }, nguyetDuc: DL.ky.nguyetDuc[al.m] === h, ky: kyNgay(al, c, h),
      lucNham: CHI.map(function (b, k) { var r = DL.lucNham[(ln + k) % 6]; return { chi: b, gio: gio(k), ten: r.name, tot: r.level === 'good', y: r.summary }; }),
      suKien: suKien(d, m, al, n)
    };
  }
  function homNay() { var t = new Date(Date.now() + TZ * 36e5); return { d: t.getUTCDate(), m: t.getUTCMonth() + 1, y: t.getUTCFullYear(), h: t.getUTCHours(), p: t.getUTCMinutes() }; }
  function thang(m, y) { var o = [], d = 1; while (hopLe(d, m, y)) o.push(ngay(d++, m, y)); return o; }

  /* ---------- Chọn ngày theo việc ---------- */
  var LON = ['Tam nương', 'Nguyệt kỵ', 'Dương Công kỵ nhật'];
  var VIEC = {
    'khai-truong': { ten: 'Khai trương, mở hàng', tot: ['Mãn', 'Thành', 'Khai'], tranh: ['Trừ', 'Chấp', 'Phá', 'Nguy', 'Thu', 'Bế'], ky: LON.concat('Vãng Vong', 'Thiên Cường') },
    'cuoi-hoi': { ten: 'Cưới hỏi', tot: ['Định', 'Thành', 'Khai'], tranh: ['Trừ', 'Phá', 'Nguy', 'Bế'], ky: LON.concat('Vãng Vong', 'Thiên Cường', 'Trùng tang/Trùng phục'), chi: { 11: 'ngày Hợi kỵ cưới gả' } },
    'dong-tho': { ten: 'Động thổ, xây sửa', tot: ['Định', 'Chấp', 'Thành'], tranh: ['Kiến', 'Phá', 'Nguy', 'Thu', 'Khai', 'Bế'], ky: LON.concat('Địa hỏa', 'Hỏa tai', 'Thiên hỏa', 'Thổ cấm', 'Thiên Cường') },
    'nhap-trach': { ten: 'Nhập trạch, về nhà mới', tot: ['Định', 'Thành', 'Khai'], tranh: ['Phá', 'Nguy', 'Bế'], ky: LON.concat('Hỏa tai', 'Thiên hỏa', 'Thiên Cường') },
    'xuat-hanh': { ten: 'Xuất hành, đi xa', tot: ['Kiến', 'Thành', 'Khai'], tranh: ['Chấp', 'Phá', 'Nguy', 'Thu', 'Bế'], ky: LON.concat('Vãng Vong'), chi: { 5: 'ngày Tỵ kỵ đi xa' } },
    'mua-xe': { ten: 'Mua xe, nhận xe', tot: ['Mãn', 'Định', 'Thành', 'Khai'], tranh: ['Phá', 'Nguy', 'Bế'], ky: LON.concat('Vãng Vong') },
    'ky-hop-dong': { ten: 'Ký hợp đồng, giao dịch', tot: ['Mãn', 'Định', 'Thành', 'Khai'], tranh: ['Trừ', 'Phá', 'Nguy', 'Bế'], ky: LON.concat('Vãng Vong') },
    'cat-toc': { ten: 'Cắt tóc', tot: ['Trừ', 'Định', 'Thành', 'Khai'], tranh: ['Phá', 'Bế'], ky: ['Nguyệt kỵ', 'Tam nương'], can: { 3: 'ngày Đinh kỵ cắt tóc' } }
  };
  /* namSinh: năm sinh âm lịch (không bắt buộc) để loại ngày xung tuổi. */
  function cham(n, viec, namSinh) {
    var v = VIEC[viec], tru = [], cong = [], tr = [], diem = 0;
    n.ky.forEach(function (k) { if (v.ky.indexOf(k.ten) >= 0) tr.push('phạm ' + k.ten); });
    if (v.tranh.indexOf(n.truc) >= 0) tr.push('trực ' + n.truc + ' nên tránh');
    if (v.can && v.can[n.can]) tr.push(v.can[n.can]);
    if (v.chi && v.chi[n.chi]) tr.push(v.chi[n.chi]);
    if (namSinh && mod(namSinh + 8 + 6, 12) === n.chi) tr.push('ngày ' + CHI[n.chi] + ' xung tuổi ' + CHI[mod(namSinh + 8, 12)]);
    if (v.tot.indexOf(n.truc) >= 0) { diem += 2; cong.push('trực ' + n.truc + ' hợp việc'); }
    if (n.hoangDao) { diem += 1; cong.push('hoàng đạo ' + n.than); }
    if (n.dongCong.muc === 'good') { diem += 2; cong.push('Đổng Công tốt'); } else if (n.dongCong.muc === 'bad') { diem -= 2; tru.push('Đổng Công chưa tốt'); }
    if (n.saoLoai === 'good') { diem += 1; cong.push('sao ' + n.sao + ' tốt'); } else if (n.saoLoai === 'bad') { diem -= 1; tru.push('sao ' + n.sao + ' xấu'); }
    return { diem: diem, muc: tr.length ? 'tranh' : diem >= 4 ? 'nen' : diem >= 1 ? 'duoc' : 'thuong', tranh: tr, cong: cong, tru: tru };
  }

  /* ---------- Theo tuổi ---------- */
  var SAO_NAM = ['Mộc Đức', 'La Hầu', 'Thổ Tú', 'Thủy Diệu', 'Thái Bạch', 'Thái Dương', 'Vân Hán', 'Kế Đô', 'Thái Âm'];
  var SAO_NU = ['Thủy Diệu', 'Kế Đô', 'Vân Hán', 'Mộc Đức', 'Thái Âm', 'Thổ Tú', 'La Hầu', 'Thái Dương', 'Thái Bạch'];
  var SAO_MUC = { 'Mộc Đức': 'good', 'Thái Dương': 'good', 'Thái Âm': 'good', 'Thủy Diệu': 'mixed', 'Thổ Tú': 'mixed', 'Vân Hán': 'mixed', 'La Hầu': 'bad', 'Kế Đô': 'bad', 'Thái Bạch': 'bad' };
  function saoHan(sinh, nam, nu) {
    var t = nam - sinh + 1, s = (nu ? SAO_NU : SAO_NAM)[mod(t, 9)], c = mod(sinh + 8, 12), h = mod(nam + 8, 12), x = c % 4;
    // Tam hợp Thân Tý Thìn → tam tai Dần Mão Thìn; Dần Ngọ Tuất → Thân Dậu Tuất; Tỵ Dậu Sửu → Hợi Tý Sửu; Hợi Mão Mùi → Tỵ Ngọ Mùi
    var tt = { 0: [2, 3, 4], 2: [8, 9, 10], 1: [11, 0, 1], 3: [5, 6, 7] }[x], i = tt.indexOf(h);
    var tue = c === h ? 'trùng tuổi năm' : mod(c + 6, 12) === h ? 'xung' : HAI[c] === h ? 'hại' : PHA[c] === h ? 'phá' : '';
    return { tuoiMu: t, sao: s, muc: SAO_MUC[s], tamTai: i + 1, thaiTue: tue, canChi: canChiNam(sinh), chi: CHI[c] };
  }
  var HOP6 = [1, 0, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2], HAI = [7, 6, 5, 4, 3, 2, 1, 0, 11, 10, 9, 8], PHA = [9, 4, 11, 6, 1, 8, 3, 10, 5, 0, 7, 2];
  var SINH = { 'Mộc': 'Hỏa', 'Hỏa': 'Thổ', 'Thổ': 'Kim', 'Kim': 'Thủy', 'Thủy': 'Mộc' }, KHAC = { 'Mộc': 'Thổ', 'Thổ': 'Thủy', 'Thủy': 'Hỏa', 'Hỏa': 'Kim', 'Kim': 'Mộc' };
  /* Chấm tuổi xông đất: so khách với gia chủ và với năm mới. */
  function xongDat(khach, chu, nam) {
    var d = 0, l = [], kc = mod(khach + 8, 12), kh = menhNam(khach).hanh;
    [[mod(chu + 8, 12), menhNam(chu).hanh, 'gia chủ', 2], [mod(nam + 8, 12), menhNam(nam).hanh, 'năm ' + canChiNam(nam), 1]].forEach(function (z) {
      var c = z[0], h = z[1], t = z[2], w = z[3];
      if (c !== kc && mod(c - kc, 4) === 0) { d += 2 * w; l.push('tam hợp với ' + t); } else if (HOP6[c] === kc) { d += 2 * w; l.push('lục hợp với ' + t); }
      if (mod(c + 6, 12) === kc) { d -= 3 * w; l.push('xung ' + t); } else if (HAI[c] === kc) { d -= 2 * w; l.push('hại ' + t); }
      if (SINH[kh] === h) { d += 2 * w; l.push('mệnh ' + kh + ' sinh ' + h + ' của ' + t); } else if (KHAC[kh] === h) { d -= 2 * w; l.push('mệnh ' + kh + ' khắc ' + h + ' của ' + t); }
      else if (kh === h) { d += w; l.push('cùng mệnh ' + h + ' với ' + t); }
    });
    return { nam: khach, tuoi: canChiNam(khach), hanh: kh, diem: d, ly: l, ky: l.some(function (x) { return /^(xung|hại)/.test(x); }) };
  }

  return { kinhDo: kinhDo, CAN: CAN, CHI: CHI, THU: THU, VIEC: VIEC, jd: jd, tuJd: tuJd, hopLe: hopLe, sangAm: sangAm, sangDuong: sangDuong, thangNhuan: thangNhuan, canChiNam: canChiNam, menhNam: menhNam,
    ngay: ngay, thang: thang, homNay: homNay, cham: cham, saoHan: saoHan, xongDat: xongDat };
})({"napAm":["Hải Trung Kim","Lư Trung Hỏa","Đại Lâm Mộc","Lộ Bàng Thổ","Kiếm Phong Kim","Sơn Đầu Hỏa","Giản Hạ Thủy","Thành Đầu Thổ","Bạch Lạp Kim","Dương Liễu Mộc","Tuyền Trung Thủy","Ốc Thượng Thổ","Tích Lịch Hỏa","Tùng Bách Mộc","Trường Lưu Thủy","Sa Trung Kim","Sơn Hạ Hỏa","Bình Địa Mộc","Bích Thượng Thổ","Kim Bạch Kim","Phú Đăng Hỏa","Thiên Hà Thủy","Đại Dịch Thổ","Thoa Xuyến Kim","Tang Đố Mộc","Đại Khê Thủy","Sa Trung Thổ","Thiên Thượng Hỏa","Thạch Lựu Mộc","Đại Hải Thủy"],"hoangDao":{"1":{"0":"Thanh Long","1":"Minh Đường","4":"Kim Quỹ","5":"Thiên Đức","7":"Ngọc Đường","10":"Tư Mệnh"},"2":{"2":"Thanh Long","3":"Minh Đường","6":"Kim Quỹ","7":"Thiên Đức","9":"Ngọc Đường","0":"Tư Mệnh"},"3":{"4":"Thanh Long","5":"Minh Đường","8":"Kim Quỹ","9":"Thiên Đức","11":"Ngọc Đường","2":"Tư Mệnh"},"4":{"6":"Thanh Long","7":"Minh Đường","10":"Kim Quỹ","11":"Thiên Đức","1":"Ngọc Đường","4":"Tư Mệnh"},"5":{"8":"Thanh Long","9":"Minh Đường","0":"Kim Quỹ","1":"Thiên Đức","3":"Ngọc Đường","6":"Tư Mệnh"},"6":{"10":"Thanh Long","11":"Minh Đường","2":"Kim Quỹ","3":"Thiên Đức","5":"Ngọc Đường","8":"Tư Mệnh"},"7":{"0":"Thanh Long","1":"Minh Đường","4":"Kim Quỹ","5":"Thiên Đức","7":"Ngọc Đường","10":"Tư Mệnh"},"8":{"2":"Thanh Long","3":"Minh Đường","6":"Kim Quỹ","7":"Thiên Đức","9":"Ngọc Đường","0":"Tư Mệnh"},"9":{"4":"Thanh Long","5":"Minh Đường","8":"Kim Quỹ","9":"Thiên Đức","11":"Ngọc Đường","2":"Tư Mệnh"},"10":{"6":"Thanh Long","7":"Minh Đường","10":"Kim Quỹ","11":"Thiên Đức","1":"Ngọc Đường","4":"Tư Mệnh"},"11":{"8":"Thanh Long","9":"Minh Đường","0":"Kim Quỹ","1":"Thiên Đức","3":"Ngọc Đường","6":"Tư Mệnh"},"12":{"10":"Thanh Long","11":"Minh Đường","2":"Kim Quỹ","3":"Thiên Đức","5":"Ngọc Đường","8":"Tư Mệnh"}},"dongCong":{"1":["bad","bad","bad","bad","good","bad","bad",{"m":"bad","3,9":"good"},"bad",{"m":"bad","7,11":"mixed"},{"m":"bad","4,0":"good","2,0":"good","6,0":"good"},"bad"],"2":["bad","bad","good","mixed",{"m":"bad","9,7":"good"},{"m":"good","6,8":"bad"},"bad",{"m":"mixed","2,10":"bad","8,10":"bad"},"good","bad","bad","mixed"],"3":["bad",{"m":"bad","3,5":"good","5,5":"good"},{"m":"mixed","6,6":"bad","4,6":"bad"},"bad",{"m":"mixed","0,8":"good","2,8":"good","8,8":"good","4,8":"bad","6,8":"bad"},{"m":"mixed","1,9":"good","9,9":"good","7,9":"bad"},"bad",{"m":"mixed","7,11":"bad","3,11":"bad","9,11":"bad"},"mixed","bad",{"m":"mixed","4,2":"good","8,2":"good"},"bad"],"4":["bad",{"m":"mixed","0,6":"good","8,6":"good","2,6":"bad","4,6":"bad"},"mixed","bad","mixed",{"m":"bad","0,10":"mixed"},"bad",{"m":"bad","2,0":"good","4,0":"good","6,0":"good"},"bad","bad",{"m":"mixed","9,3":"good","1,3":"good"},"bad"],"5":[{"m":"bad","0,6":"mixed"},{"m":"mixed","1,7":"bad"},{"m":"mixed","6,8":"bad"},"bad",{"m":"good","2,10":"mixed","8,10":"mixed"},{"m":"mixed","9,11":"bad"},"bad","bad",{"m":"good","8,2":"mixed"},"bad",{"m":"good","4,4":"bad","0,4":"bad"},{"m":"bad","1,5":"good","7,5":"good"}],"6":["bad",{"m":"good","2,8":"bad","6,8":"mixed"},"mixed","mixed",{"m":"mixed","3,11":"good","1,11":"good","5,11":"good","7,11":"bad","9,11":"bad"},{"m":"mixed","2,0":"good","6,0":"good","0,0":"bad","8,0":"bad"},"bad",{"m":"mixed","0,2":"good"},"good",{"m":"mixed","6,4":"bad","4,4":"bad"},{"m":"bad","1,5":"mixed","9,5":"mixed"},{"m":"bad","0,6":"mixed","2,6":"mixed","8,6":"mixed","6,6":"mixed"}],"7":[{"m":"bad","4,8":"mixed"},"mixed","bad","bad",{"m":"mixed","2,0":"good"},"bad","bad",{"m":"mixed","9,3":"good","3,3":"good","1,3":"bad"},"mixed","bad","mixed","mixed"],"8":["bad","good","mixed","mixed",{"m":"mixed","5,1":"bad"},"good","mixed","good","good","mixed","mixed",{"m":"good","4,8":"mixed"}],"9":[{"m":"bad","2,10":"good"},"good","good","mixed","good","mixed","mixed","good","good","mixed","mixed","bad"],"10":["bad","bad","bad",{"m":"mixed","0,2":"good"},"good","mixed",{"m":"bad","1,5":"mixed"},"good",{"m":"mixed","1,7":"bad"},"mixed","good","mixed"],"11":["mixed","good","good","bad","bad","good","mixed",{"m":"good","5,7":"mixed"},"good","mixed","mixed","good"],"12":[{"m":"mixed","1,1":"good","5,1":"good"},"good","mixed",{"m":"mixed","8,4":"good"},"mixed","good",{"m":"mixed","9,7":"good"},"mixed","good","mixed","mixed","mixed"]},"sao":{"Giác":{"rating":"good","animal":"Giác Mộc Giao","summary":"Tốt cho công danh, gặp quý nhân, cưới hỏi; nên tránh mai táng, sửa âm phần."},"Cang":{"rating":"bad","animal":"Cang Kim Long","summary":"Nên giữ mình, chôn cất và hôn nhân đều nên tránh."},"Đê":{"rating":"bad","animal":"Đê Thổ Lạc","summary":"Xấu cho động thổ, hôn nhân, ký kết, xây cất và xuất hành."},"Phòng":{"rating":"good","animal":"Phòng Nhật Thỏ","summary":"Tốt cho điền tài, xây cất, cưới xin và việc gia đình."},"Tâm":{"rating":"bad","animal":"Tâm Nguyệt Hổ","summary":"Bất lợi cho ăn hỏi, cưới xin, kinh doanh và kiện tụng."},"Vĩ":{"rating":"good","animal":"Vĩ Hỏa Hổ","summary":"Tốt cho làm nhà, cưới gả, xuất ngoại, kinh doanh và thăng tiến."},"Cơ":{"rating":"good","animal":"Cơ Thủy Báo","summary":"Tốt cho sự nghiệp, nhà cửa, tiền bạc và âm phần."},"Đẩu":{"rating":"good","animal":"Đẩu Mộc Giải","summary":"Tốt cho hôn nhân, chăn nuôi, cấy gặt, làm nhà và ao hồ."},"Ngưu":{"rating":"bad","animal":"Ngưu Kim Ngưu","summary":"Dễ hao tài, gây dựng và cưới hỏi nên cẩn trọng."},"Nữ":{"rating":"bad","animal":"Nữ Thổ Bức","summary":"Bất lợi cho giao dịch, sinh nở và việc tài chính gia đình."},"Hư":{"rating":"bad","animal":"Hư Nhật Thử","summary":"Chủ tai ương, nên tránh việc tình cảm và việc lớn."},"Nguy":{"rating":"bad","animal":"Nguy Nguyệt Yến","summary":"Kỵ làm nhà, kinh doanh và việc hiếu."},"Thất":{"rating":"good","animal":"Thất Hỏa Trư","summary":"Tốt cho công danh, mở hiệu, làm nhà, hôn nhân."},"Bích":{"rating":"good","animal":"Bích Thủy Dư","summary":"Tốt cho cưới hỏi, sinh con, thương mại, kinh doanh, làm nhà."},"Khuê":{"rating":"mixed","animal":"Khuê Mộc Lang","summary":"Có phần lành cho vợ chồng, nhưng tránh mở hàng, động thổ, đưa ma, sửa mộ."},"Lâu":{"rating":"good","animal":"Lâu Kim Cẩu","summary":"Tốt cho lợp mái, thêm người thêm của, hôn nhân và nhận chức."},"Vị":{"rating":"good","animal":"Vị Thổ Trĩ","summary":"Tốt cho mua bán, xây nhà, cưới hỏi và việc lớn."},"Mão":{"rating":"bad","animal":"Mão Nhật Kê","summary":"Bất lợi cho chăn nuôi, làm nhà, nhận chức và hôn nhân."},"Tất":{"rating":"good","animal":"Tất Nguyệt Ô","summary":"Tốt cho nông trang, nhà cửa, hôn thú và sinh con."},"Chủy":{"rating":"bad","animal":"Chủy Hỏa Hầu","summary":"Dễ vướng cửa quan, hao tài, người có chức nên giữ gìn."},"Sâm":{"rating":"mixed","animal":"Sâm Thủy Viên","summary":"Tốt cho mưu cầu sự nghiệp, mở hiệu, xây nhà; hôn thú cần cân nhắc."},"Tỉnh":{"rating":"good","animal":"Tỉnh Mộc Hãn","summary":"Tốt cho thi cử, trồng trọt, chăn nuôi, làm nhà, hôn thú; tránh việc tang."},"Quỷ":{"rating":"bad","animal":"Quỷ Kim Dương","summary":"Xấu cho làm nhà, cưới xin; chỉ lợi việc hiếu tang."},"Liễu":{"rating":"bad","animal":"Liễu Thổ Chương","summary":"Nhiều nguy nan, hao tài tổn sức, nên giữ an ổn."},"Tinh":{"rating":"mixed","animal":"Tinh Nhật Mã","summary":"Tránh hợp hôn; tốt hơn cho làm nhà và công danh."},"Trương":{"rating":"good","animal":"Trương Nguyệt Lộc","summary":"Tốt cho làm nhà, cưới hỏi, mở hàng, nhập học và tang ma."},"Dực":{"rating":"bad","animal":"Dực Hỏa Xà","summary":"Kỵ làm nhà và việc nam nữ; cần giữ nề nếp."},"Chẩn":{"rating":"good","animal":"Chẩn Thủy Dẫn","summary":"Tốt cho thăng quan, việc hiếu, việc hôn và kinh doanh."}},"ky":{"duongCong":{"1":[13],"2":[11],"3":[9],"4":[7],"5":[5],"6":[3],"7":[8,29],"8":[27],"9":[25],"10":[23],"11":[21],"12":[19]},"vangVong":{"1":2,"2":5,"3":8,"4":11,"5":3,"6":6,"7":9,"8":0,"9":4,"10":7,"11":10,"12":1},"thienHoa":{"1":0,"2":3,"3":6,"4":9,"5":0,"6":3,"7":6,"8":9,"9":0,"10":3,"11":6,"12":9},"diaHoa":{"1":5,"2":6,"3":2,"4":8,"5":3,"6":9,"7":4,"8":10,"9":5,"10":11,"11":0,"12":6},"hoaTai":{"1":1,"2":7,"3":2,"4":8,"5":3,"6":9,"7":4,"8":10,"9":5,"10":11,"11":0,"12":6},"thienCuong":{"1":5,"2":0,"3":7,"4":2,"5":9,"6":4,"7":11,"8":6,"9":1,"10":8,"11":3,"12":10},"nguyetDuc":{"1":11,"2":10,"3":9,"4":8,"5":7,"6":6,"7":5,"8":4,"9":3,"10":2,"11":1,"12":0}},"lucNham":[{"name":"Đại An","level":"good","element":"Mộc","summary":"Bình an, hợp việc chắc chắn, cầu ổn định và gặp quý nhân."},{"name":"Lưu Niên","level":"bad","element":"Thủy","summary":"Việc dễ chậm, tin tức muộn, nên giữ nhịp và tránh vội vàng."},{"name":"Tốc Hỷ","level":"good","element":"Hỏa","summary":"Có tin vui, hợp gặp gỡ, cầu tài, xuất hành việc cần nhanh."},{"name":"Xích Khẩu","level":"bad","element":"Kim","summary":"Dễ sinh tranh cãi, nên cẩn trọng lời nói, giấy tờ và kiện tụng."},{"name":"Tiểu Cát","level":"good","element":"Thủy","summary":"Cát lành vừa phải, hợp giao dịch nhỏ, gặp người, tìm tin."},{"name":"Không Vong","level":"bad","element":"Thổ","summary":"Việc dễ rỗng kết quả, hạn chế khởi sự lớn hoặc cầu chắc thắng."}],"lucDieu":{"Đại An":"Ngày thiên về ổn định, nên chọn việc chắc chắn, cầu bình an.","Lưu Niên":"Việc dễ chậm, hợp rà soát, giữ nhịp và tránh quyết định vội.","Tốc Hỷ":"Tốt cho tin vui, gặp gỡ, liên hệ, khai mở việc cần tiến nhanh.","Xích Khẩu":"Dễ phát sinh lời qua tiếng lại, nên giữ lời nói và giấy tờ rõ ràng.","Tiểu Cát":"Cát nhẹ, hợp việc vừa phải, giao dịch nhỏ, thăm hỏi, khởi sự gọn.","Không Vong":"Nên thận trọng, hạn chế việc lớn hoặc việc cần kết quả chắc chắn."}});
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
    var a = X.sangAm(n.d, n.m, n.y), b = X.sangAm(h.d, h.m, h.y), t = h.y - n.y - (h.m < n.m || (h.m === n.m && h.d < n.d) ? 1 : 0), song = J(h) - J(n);
    var sn = X.hopLe(n.d, n.m, h.y) ? { d: n.d, m: n.m, y: h.y } : { d: 1, m: 3, y: h.y };
    if (J(sn) < J(h)) sn = X.hopLe(n.d, n.m, h.y + 1) ? { d: n.d, m: n.m, y: h.y + 1 } : { d: 1, m: 3, y: h.y + 1 };
    var sa = amNam(a, b.y); if (!sa || J(sa.ngay) < J(h)) sa = amNam(a, b.y + 1);
    var nghin = (Math.floor(song / 1000) + 1) * 1000;
    return { am: a, tuoi: t, mu: b.y - a.y + 1, song: song, sinhNhat: sn, con: J(sn) - J(h), sinhNhatAm: sa && sa.ngay, nghin: nghin, ngayNghin: D(J(n) + nghin), menh: X.menhNam(a.y), canChi: X.canChiNam(a.y), lechNam: a.y !== n.y };
  }

  /* ===== Lịch .ics ===== muc: [{ngay, ten, ta}] */
  function ics(muc, ten) {
    function hai(x) { return (x < 10 ? '0' : '') + x; } function s(n) { return '' + n.y + hai(n.m) + hai(n.d); }
    function th(t) { return String(t).replace(/([\\,;])/g, '\\$1').replace(/\n/g, '\\n'); }
    return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Lich Xua//VI', 'CALSCALE:GREGORIAN', 'X-WR-CALNAME:' + th(ten)].concat([].concat.apply([], muc.map(function (x, i) {
      return ['BEGIN:VEVENT', 'UID:' + s(x.ngay) + '-' + i + '@lichxua.com', 'DTSTAMP:20260101T000000Z', 'DTSTART;VALUE=DATE:' + s(x.ngay), 'DTEND;VALUE=DATE:' + s(D(J(x.ngay) + 1)), 'SUMMARY:' + th(x.ten), 'DESCRIPTION:' + th(x.ta || ''), 'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + th(x.ten), 'TRIGGER:-P3D', 'END:VALARM', 'END:VEVENT'];
    })), ['END:VCALENDAR']).join('\r\n');
  }

  return { CUNG: CUNG, SAO: SAO, TRUNG_KHI: TRUNG_KHI, LO_BAN: LO_BAN, cungPhi: cungPhi, batTrach: batTrach, hopCung: hopCung, loBan: loBan, soDep: soDep, thanSo: thanSo, namCaNhan: namCaNhan, cungSao: cungSao, amNam: amNam, mocGio: mocGio, dayThang: dayThang, ngayLe: ngayLe, khoang: khoang, congNgay: congNgay, congThang: congThang, congLam: congLam, tuanISO: tuanISO, hopTuoi: hopTuoi, namSinhCon: namSinhCon, tuoi: tuoi, ics: ics };
})(XN);
/* Giao diện: mỗi khối <div data-xn="ten"> trong trang được dựng thành một công cụ. Mọi phép tính chạy trên máy người xem. */
(function () {
  'use strict';
  var d = document, H = XN.homNay(), Q = {}, nut = '<button type="button" class="nut';
  /* Hình nằm cạnh tệp này: tranh/*.svg (con giáp) và cu-do/*.svg (cụ đồ). CU là các hình cụ đã có, BAI là dáng riêng của từng bài (dáng đầu bài, dáng ô lời), dung.mjs điền; hình chưa có thì chỗ đó giữ cuốn sách. */
  var GOC = d.currentScript ? d.currentScript.src.replace(/[^\/]*$/, '') : '/', CU = ['ao-lang', 'cau-ca', 'cham-cay', 'chep-sach', 'chi-duong', 'cho-chu', 'cho', 'dan-do-doi-tre', 'dat-tre-qua-cau', 'day-thu-phap', 'day-tre', 'di-cho', 'dien-thoai', 'dong-tho', 'dong-vien', 'duong-sinh', 'giup-tra-lich', 'goi-video', 'khac-van', 'khai-truong', 'khan', 'khong-thay', 'li-xi', 'mai-muc', 'mat', 'may-tinh', 'ngam-trang', 'ngay-thuong', 'ngay-tot', 'ngay-tranh', 'quet-san', 'ru-chau', 'tet', 'thuy-dinh-trong', 'tuong-nho', 'viet-cau-doi', 'xach-do', 'xe-moi', 'xem-ngay-giup-lang', 'xep-nam-mau'], BAI = {"12-con-giap":["khac-van"],"12-truc":["ngay-thuong"],"2027-la-nam-con-gi":["khac-van"],"24-tiet-khi":["cho"],"banh-chung-banh-tet":["di-cho"],"bao-sai-ban-tho":["khan"],"boc-bat-huong":["khan"],"can-chi-la-gi":["day-tre"],"canh-ba-la-may-gio":["ngam-trang"],"cau-chuc-tet":["viet-cau-doi"],"cay-neu-ngay-tet":["tet"],"co-tang-nen-kieng-gi":["tuong-nho"],"cung-giao-thua-may-gio-2027":["khan"],"cung-ong-tao-ngay-nao-2027":["khan"],"dam-ngo-la-gi":["dan-do-doi-tre"],"dong-chi-2027":["chep-sach"],"duong-cong-ky-nhat-2027":["ngay-tranh"],"gio-dan-la-may-gio":["duong-sinh"],"gio-luc-nham-khong-minh":["giup-tra-lich"],"gio-to-hung-vuong-2027":["khan"],"gio-ty-la-may-gio":["chep-sach"],"ha-chi-2027":["cau-ca","duong-sinh"],"hoang-oc-la-gi":["giup-tra-lich"],"khai-but-dau-nam-2027":["cho-chu"],"kieng-ky-ngay-tet":["ngay-tranh"],"kim-lau-la-gi":["ngay-thuong","dong-vien"],"lap-dong-2027":["quet-san"],"lap-xuan-2027":["cham-cay"],"le-lai-mat":["dan-do-doi-tre"],"le-vu-lan-2027":["goi-video","tuong-nho"],"li-xi-tet":["li-xi"],"lich-nghi-le-2027":["dien-thoai"],"lich-nghi-tet-2027":["tet"],"mam-ngu-qua-ngay-tet":["di-cho"],"menh-hoa-hop-mau-gi":["xep-nam-mau"],"menh-kim-hop-mau-gi":["xep-nam-mau"],"menh-moc-hop-mau-gi":["xep-nam-mau","cham-cay"],"menh-theo-nam-sinh":["xep-nam-mau","giup-tra-lich"],"menh-tho-hop-mau-gi":["xep-nam-mau","dong-tho"],"menh-thuy-hop-mau-gi":["xep-nam-mau","cau-ca"],"mung-1-den-mung-10-tet-2027":["tet"],"mung-1-kieng-gi":["ngay-tranh"],"mung-tho-bao-nhieu-tuoi":["goi-video"],"nam-2027-co-30-tet-khong":["giup-tra-lich"],"nam-nhuan-la-nam-nao":["dien-thoai"],"ngay-dep-thang-1-2027":["ngay-tot"],"ngay-dep-thang-2-2027":["ngay-tot"],"ngay-hoang-dao-hac-dao":["ngay-tot"],"ngay-ram-la-ngay-nao":["ngam-trang"],"ngay-tam-nuong-nguyet-ky-2027":["dat-tre-qua-cau"],"ngay-tot-cat-toc-2027":["ngay-tot"],"ngay-tot-cuoi-hoi-2027":["dan-do-doi-tre"],"ngay-tot-dong-tho-2027":["dong-tho"],"ngay-tot-khai-truong-2027":["khai-truong"],"ngay-tot-ky-hop-dong-2027":["mai-muc"],"ngay-tot-mua-xe-2027":["xe-moi"],"ngay-tot-nhap-trach-2027":["xach-do"],"ngay-tot-xuat-hanh-dau-nam-2027":["chi-duong"],"ngay-via-than-tai-2027":["khai-truong"],"ngu-hanh-tuong-sinh-tuong-khac":["xep-nam-mau","day-thu-phap"],"nhi-thap-bat-tu":["ngay-thuong"],"ram-thang-7-2027":["khan"],"ram-thang-chap-2027":["khan"],"sinh-con-nam-2027":["ru-chau"],"sinh-nam-1940-1949-menh-gi":["chep-sach"],"sinh-nam-1950-1959-menh-gi":["chep-sach"],"sinh-nam-1960-1969-menh-gi":["chep-sach"],"sinh-nam-1970-1979-menh-gi":["chep-sach"],"sinh-nam-1980-1989-menh-gi":["may-tinh"],"sinh-nam-1990-1999-menh-gi":["may-tinh"],"sinh-nam-2000-2009-menh-gi":["day-thu-phap"],"sinh-nam-2010-2019-menh-gi":["day-tre"],"tam-hop":["dan-do-doi-tre"],"tam-tai-2027":["dat-tre-qua-cau","dong-vien"],"tet-doan-ngo-2027":["di-cho"],"tet-han-thuc-2027":["di-cho"],"tet-nguyen-dan-2028":["dien-thoai"],"tet-nguyen-tieu-2027":["cho-chu"],"tet-trung-thu-2027":["ngam-trang"],"thang-chap-la-thang-may":["quet-san"],"thang-gieng-la-thang-may":["cham-cay"],"thang-nhuan-am-lich":["dien-thoai"],"thap-huong-may-nen":["khan"],"tiet-thanh-minh-2027":["tuong-nho"],"trap-hoi-gom-nhung-gi":["dan-do-doi-tre"],"tu-hanh-xung":["ngay-tranh"],"tuoi-lam-nha-2027":["xem-ngay-giup-lang"],"tuoi-mu-la-gi":["day-tre"],"xa-tang-la-gi":["tuong-nho"]};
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
    var cu = b.textContent; function xong() { b.textContent = 'Đã chép'; setTimeout(function () { b.textContent = cu; }, 1600); }
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(t).then(xong);
    var a = d.createElement('textarea'); a.value = t; d.body.appendChild(a); a.select(); try { d.execCommand('copy'); xong(); } catch (e) {} a.remove();
  }
  /* Nhận định chung của ngày, theo số việc hợp / phải tránh */
  function danhGia(n) {
    var hop = [], ky = [], kh = [], kk = [];
    Object.keys(XN.VIEC).forEach(function (v) { var c = XN.cham(n, v); if (c.muc === 'nen' || c.muc === 'duoc') { hop.push(XN.VIEC[v].ten); kh.push(v); } else if (c.muc === 'tranh') { ky.push(XN.VIEC[v].ten); kk.push(v); } });
    return { hop: hop, ky: ky, kh: kh, kk: kk, ten: hop.length >= 5 ? 'Ngày tốt' : hop.length >= 2 ? 'Tốt vừa' : ky.length >= 6 ? 'Nên tránh việc lớn' : 'Bình thường', lop: hop.length >= 5 ? 'tot' : hop.length >= 2 ? 'vua' : ky.length >= 6 ? 'xau' : 'vua' };
  }

  /* Số màu in của tranh theo nhận định: 4 tốt, 2 tốt vừa, 1 bình thường, 0 nên tránh */
  function soMau(g) { return g.lop === 'tot' ? 4 : g.lop === 'xau' ? 0 : g.hop.length >= 2 ? 2 : 1; }
  var NOI = {
    4: ['ngay-tot', 'Ngày này hợp nhiều việc. Bạn chọn giờ tốt bên dưới cho tiện.', 'dvxc'],
    2: ['ngay-thuong', 'Ngày này hợp vài việc. Bạn mở mục Hợp việc bên dưới trước khi chọn.', 'dv'],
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
  /* Hình cụ đồ chỉ tải khi sắp cuộn tới, chỗ đã chừa sẵn nên trang không nhảy */
  function napCu(g) {
    $$('.cu[data-cu]:not(.co)', g).forEach(function (o) {
      var co = CU.indexOf(o.dataset.cu) >= 0; if (!co && o.parentNode.classList.contains('bai-dau')) return;
      var i = new Image(); i.alt = ''; i.width = 640; i.height = 800; i.loading = o.closest('.bai-dau') ? 'eager' : 'lazy'; i.decoding = 'async'; i.onerror = function () { i.remove(); o.classList.remove('co'); };
      i.src = GOC + (co ? 'cu-do/cu-do-' + o.dataset.cu + '.svg' : 'tranh/canh/cu-' + (VE[o.dataset.cu] || 'doc-sach') + '.svg'); o.appendChild(i); o.classList.add('co');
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
    var T = [['Văn khấn', 'khan'], ['Tết 2027', 'tet'], ['Xem ngày', 'viec'], ['Lễ tết', 'le'], ['Kiến thức lịch', 'hoc']];
    $$('.ds-bai article').forEach(function (a) { var n = $('.nhan-bai', a), t = n ? n.textContent.split('|') : []; T.some(function (x) { if (t.indexOf(x[0]) >= 0) { a.className = 'o-' + x[1]; return true; } });
      if (!a.dataset.anh) return; var i = new Image(); i.alt = ''; i.width = 480; i.height = 270; i.loading = 'lazy'; i.decoding = 'async'; i.className = 'anh-nho'; i.onerror = function () { i.remove(); a.classList.remove('co-anh'); };
      i.src = a.dataset.anh.replace(/(\/bai-viet\/)([\w-]+\.webp)$/, '$1nho/$2'); a.insertBefore(i, a.firstChild); a.classList.add('co-anh'); });
    var o = window.LANG_DAN, b = $('.trang-bai .than-bai'); if (!o || !b) return;
    var h = d.createElement('div'); h.className = 'dan'; h.innerHTML = '<span class="cu" data-cu="' + (o[1] === 'khan' ? 'khan' : 'ngay-tot') + '"></span><div><p class="loi"><b>Ông Đồ Nghiên dặn:</b> ' + o[3] + '</p><a class="nut chinh" href="' + o[4] + '">' + o[5] + '</a></div>';
    b.parentNode.insertBefore(h, b.nextSibling);
  }
  /* Cảnh làng đầu trang chủ: nạp một lần, đổi ngày thì chỉ đổi số cờ kéo lên (data-co, cùng số với màu tranh) */
  function canhLang(k) {
    var o = $('[data-canh]'), v = o && $('.canh-ve', o); if (!v) return;
    o.dataset.co = k; if (v.dataset.nap) return; v.dataset.nap = 1;
    fetch(GOC + 'tranh/lang.svg').then(function (r) { if (!r.ok) throw 0; return r.text(); }).then(function (s) { v.innerHTML = s; }).catch(function () {});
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
      '<figure class="to-tranh"><div class="tranh" data-tranh="' + CON[n.chi] + '" data-mau="' + k + '"></div><figcaption>' + trang(n) + 'Ngày ' + n.canChi.ngay + '</figcaption></figure>' +
      '<div class="to-kq"><span class="dau ' + g.lop + '">' + g.ten + '</span><span class="muc-in" aria-hidden="true">' + ['d', 'v', 'x', 'c'].map(function (m) { return '<i' + (NOI[k][2].indexOf(m) >= 0 ? ' class="' + m + '"' : '') + '></i>'; }).join('') + '</span><small>Tranh càng nhiều màu, cờ làng kéo càng nhiều thì ngày càng hợp nhiều việc.</small></div>' +
      '<div class="to-cu"><span class="cu" data-cu="' + NOI[k][0] + '"></span><p>' + NOI[k][1] + '</p></div>' +
      '<dl><div><dt>Tháng</dt><dd>' + n.canChi.thang + '</dd></div><div><dt>Năm</dt><dd>' + n.canChi.nam + '</dd></div><div><dt>Tiết khí</dt><dd>' + n.tiet + '</dd></div></dl></div>';
  }
  function gioHD(n) { return '<ul class="gio">' + n.gioHD.map(function (h) { return '<li><b>' + h.chi + '</b><span>' + h.gio.replace('-', '–') + 'h</span></li>'; }).join('') + '</ul>'; }
  /* Ba tấm gập dưới tờ lịch: lúc đóng vẫn thấy icon của việc hợp, việc tránh; mở ra mới đọc chữ */
  function chiTiet(n) {
    var g = danhGia(n), ngoai = [ic('loai-ngay') + (n.hoangDao ? 'Hoàng đạo' : 'Hắc đạo'), ic('truc') + 'Trực ' + n.truc, ic('sao') + 'Sao ' + n.sao, ic(HANH[n.hanh]) + 'Mệnh ' + n.hanh];
    function tam(lop, dau, ten, kh, tenViec) {
      return '<details class="gap ' + lop + '"><summary>' + ic(dau, 40) + '<b>' + ten + '</b><span class="gap-ic">' + (kh.length ? kh.map(function (v) { return ic(v); }).join('') : '<small>Không có việc nào nổi bật</small>') + '</span></summary>' +
        (kh.length ? '<ul class="viec">' + kh.map(function (v, i) { return '<li><a href="/p/xem-ngay-tot.html?viec=' + v + '">' + ic(v, 40) + tenViec[i] + '</a></li>'; }).join('') + '</ul>' : '<p class="mo">Ngày này việc hằng ngày cứ làm như thường.</p>') + '</details>';
    }
    return tam('gap-hop', 'hop', 'Hợp ' + g.kh.length + ' việc', g.kh, g.hop) + tam('gap-tranh', 'tranh', 'Nên tránh ' + g.kk.length + ' việc', g.kk, g.ky) +
      '<details class="gap gap-ct"><summary>' + ic('con-giap', 40) + '<b>Chi tiết ngày ' + n.canChi.ngay + '</b><span class="gap-chu">' + ngoai.map(function (x) { return '<span>' + x + '</span>'; }).join('') + '</span></summary><dl class="ct8">' +
      [['loai-ngay', 'Loại ngày', (n.hoangDao ? 'Hoàng đạo' : 'Hắc đạo') + ' (' + n.than + ')'], ['truc', 'Trực', n.truc], ['sao', 'Sao', n.sao + ' (' + { good: 'tốt', bad: 'xấu', mixed: 'tốt xấu tùy việc' }[n.saoLoai] + '). ' + n.saoY],
        ['ngay-ky', 'Ngày kỵ', n.ky.length ? n.ky.map(function (k) { return '<b>' + k.ten + '</b>: tránh ' + k.tranh.join(', '); }).join('<br>') : 'Không phạm ngày kỵ nào trong bảng'],
        ['tuoi-xung', 'Tuổi xung', 'Tuổi ' + n.xung + ', nặng nhất là ' + n.tuoiXung.join(', ')], [HANH[n.hanh], 'Ngũ hành', n.napAm + ' (mệnh ' + n.hanh + ')'],
        ['dong-cong', 'Đổng Công', { good: 'Tốt', bad: 'Chưa tốt', mixed: 'Cân nhắc' }[n.dongCong.muc]], ['luc-dieu', 'Lục diệu', n.lucDieu + '. ' + n.lucDieuY]]
        .map(function (r) { return '<div>' + ic(r[0], 44) + '<dt>' + r[1] + '</dt><dd>' + r[2] + '</dd></div>'; }).join('') + '</dl><p class="mo">Mỗi cách xem có thể cho kết quả khác nhau. Mục "Hợp việc" cộng điểm từ trực, sao, hoàng đạo, Đổng Công và ngày kỵ.</p></details>';
  }

  function luoi(m, y, chon) {
    var t = XN.thang(m, y), o = '', i, dau = (t[0].thuSo + 6) % 7;
    for (i = 0; i < dau; i++) o += '<span class="tr"></span>';
    t.forEach(function (n) {
      var le = n.suKien.filter(function (s) { return s.ten !== 'Ngày rằm' && s.ten !== 'Mùng 1 âm lịch'; }), nay = n.d === H.d && m === H.m && y === H.y;
      o += '<a href="' + lk(n) + '" data-d="' + n.d + '" class="' + [n.thuSo === 0 || le.some(function (s) { return s.nghi; }) ? 'cn' : '', nay ? 'nay' : '', chon && chon.d === n.d && chon.m === m && chon.y === y ? 'chon' : '', n.al.d === 1 || n.al.d === 15 ? 'ram' : '', danhGia(n).lop === 'tot' ? 'dep' : ''].join(' ') +
        '" aria-label="' + n.thu + ' ' + ngan(n) + ', âm lịch ' + n.al.d + '/' + n.al.m + (le.length ? ', ' + le[0].ten : '') + '"><b>' + n.d + '</b><small>' + (n.al.d === 1 ? '1/' + n.al.m + (n.al.nhuan ? 'n' : '') : n.al.d) + '</small>' + (n.hoangDao ? '<i title="Hoàng đạo"></i>' : '') + (le.length ? '<em>' + le[0].ten + '</em>' : '') + '</a>';
    });
    return '<div class="luoi"><span class="dt">T2</span><span class="dt">T3</span><span class="dt">T4</span><span class="dt">T5</span><span class="dt">T6</span><span class="dt">T7</span><span class="dt cn">CN</span>' + o + '</div>';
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
      var c = docNgay(Q.ngay) || { d: H.d, m: H.m, y: H.y }, theoThang;
      g.innerHTML = '<div class="hn"><div class="hn-to"><p class="hn-cau" aria-live="polite"></p><div data-to></div><div class="hn-nut">' + nut + '" data-l="-1">‹ Hôm trước</button>' + nut + ' chinh" data-l="0">Hôm nay</button>' + nut + '" data-l="1">Hôm sau ›</button></div>' +
        '<label class="hn-chon">Xem ngày khác <input type="date" min="1900-01-01" max="2100-12-31"></label></div><div class="hn-trai"><div class="o" data-thang></div><section class="o"><h2 class="co-ic">' + ic('gio-tot', 36) + 'Giờ hoàng đạo</h2><div data-gio></div></section></div><div class="hn-gap" data-ct></div></div>';
      function ve(dau) {
        var n = XN.ngay(c.d, c.m, c.y), k = cach(c);
        $('.hn-cau', g).innerHTML = '<b>' + noi(k) + '</b>: ' + n.thu + ', ' + ngan(n) + ', ' + tenAm(n.al) + ' năm ' + n.canChi.nam + '.';
        $('[data-to]', g).innerHTML = toLich(n); napTranh(g); napCu(g); canhLang(soMau(danhGia(n))); $('[data-gio]', g).innerHTML = gioHD(n); var o = $('[data-ct]', g), mo = $$('details', o).map(function (x) { return x.open; }); o.innerHTML = chiTiet(n); $$('details', o).forEach(function (x, i) { x.open = !!mo[i]; }); $('input[type=date]', g).value = iso(c);
        d.documentElement.setAttribute('data-hanh', n.hanh);
        if (!dau) try { history.replaceState(null, '', k === 0 ? location.pathname : lk(c)); } catch (e) {}
      }
      theoThang = ganThang($('[data-thang]', g), c.m, c.y, c, function (x) { c = x; ve(); });
      $$('[data-l]', g).forEach(function (b) { b.onclick = function () { c = +b.dataset.l ? XN.tuJd(XN.jd(c.d, c.m, c.y) + +b.dataset.l) : { d: H.d, m: H.m, y: H.y }; ve(); theoThang(c); }; });
      $('input[type=date]', g).onchange = function () { var x = tuIso(this.value); if (x) { c = x; ve(); theoThang(c); } };
      ve(1);
    },
    'lich-thang': function (g) {
      var m = +g.dataset.m || H.m, y = +g.dataset.y || H.y;
      /* Bốn mùa trên đầu tờ lịch: mỗi mùa một cảnh, đổi theo tháng đang xem */
      var MUA = [['xuan', 'cay-neu be-canh-dao banh-chung hoc-tro'], ['ha', 'khom-lua muc-dong tam-sen be-tha-dieu'], ['thu', 'cay-da be-den-ong-sao trong-hoi mua-lan'], ['dong', 'nha-tranh dun-rom be-om-ga cu-uong-che']];
      g.innerHTML = '<div class="mua" aria-hidden="true"></div><div data-a></div><div data-b aria-live="polite"></div><section class="trong-thang"><h2 class="co-ic">' + ic('lich-thang', 36) + '<span></span></h2><ul class="sap"></ul></section>';
      var b = $('[data-b]', g), mua = $('.mua', g);
      ganThang($('[data-a]', g), m, y, null, function (c) { var n = XN.ngay(c.d, c.m, c.y); b.innerHTML = '<div class="tom">' + anhCon(n.chi + 4, 80) + '<p><b>' + n.thu + ', ' + ngan(n) + '</b> là ' + tenAm(n.al) + ', ngày ' + n.canChi.ngay + ', ' + (n.hoangDao ? 'hoàng đạo ' + n.than : 'hắc đạo ' + n.than) + '. <a href="' + lk(n) + '">Xem đủ ngày này</a></p></div>'; }, function (m, y) {
        var k = MUA[m < 4 ? 0 : m < 7 ? 1 : m < 10 ? 2 : 3], l = XN.thang(m, y).filter(function (n) { return n.suKien.length; });
        if (mua.dataset.mua !== k[0]) { mua.dataset.mua = k[0]; mua.innerHTML = k[1].split(' ').map(function (t) { return canh(t, 150, 130); }).join(''); }
        $('.trong-thang h2 span', g).textContent = 'Ngày đáng nhớ trong tháng ' + m + '/' + y; $('.sap', g).innerHTML = l.map(function (n) { return dongLe(n); }).join(''); b.innerHTML = '';
      });
    },
    /* Các ngày lễ, rằm, mùng 1 sắp tới (data-so: số dòng) */
    'sap-toi': function (g) {
      var o = '', c = 0, so_ = +g.dataset.so || 5, j = XN.jd(H.d, H.m, H.y), i, x, n;
      for (i = 0; i < 120 && c < so_; i++) { x = XN.tuJd(j + i); n = XN.ngay(x.d, x.m, x.y); if (n.suKien.length && !/^Mùng [23] Tết/.test(n.suKien[0].ten)) { o += dongLe(n, i); c++; } }
      g.innerHTML = '<ul class="sap">' + o + '</ul>';
    },
    'con-tet': function (g) {
      var y = XN.sangAm(H.d, H.m, H.y).y + 1, t = XN.sangDuong(1, 1, y); g.innerHTML = '<b>' + cach(t) + '</b><span>ngày nữa đến Tết ' + XN.canChiNam(y) + '</span><small>Mùng 1 là ' + XN.ngay(t.d, t.m, t.y).thu + ', ' + ngan(t) + '</small>';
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
      f.oninput = tinh; f.onsubmit = function (e) { e.preventDefault(); tinh(); }; dat(H); tinh();
    },
    'ngay-tot': function (g) {
      var v0 = Q.viec && XN.VIEC[Q.viec] ? Q.viec : g.dataset.viec || 'khai-truong'; g.classList.add('o');
      g.innerHTML = '<form class="mau"><label class="rong">Việc cần làm<select name="v">' + Object.keys(XN.VIEC).map(function (k) { return '<option value="' + k + '"' + (k === v0 ? ' selected' : '') + '>' + XN.VIEC[k].ten + '</option>'; }).join('') + '</select></label><label>Từ ngày<input name="a" type="date" min="1900-01-01" max="2100-12-31"></label><label>Trong<select name="k"><option value="30">30 ngày</option><option value="60" selected>60 ngày</option><option value="90">90 ngày</option><option value="180">6 tháng</option></select></label><label>Năm sinh<input name="s" type="number" inputmode="numeric" min="1920" max="2026" placeholder="VD: 1990"></label></form><p class="mo">Năm sinh âm lịch không bắt buộc, nhập vào thì trang bỏ các ngày xung tuổi.</p><div class="kq" aria-live="polite"></div>';
      var f = $('form', g), kq = $('.kq', g), tu = g.dataset.tu && docNgay(g.dataset.tu); if (tu && cach(tu) < 0) tu = null; f.a.value = iso(tu || H);
      function the(x) {
        var n = x.n; return '<li class="nt ' + x.c.muc + '"><a href="' + lk(n) + '"><span class="nt-so">' + (x.c.muc === 'nen' ? anhCon(n.chi + 4, 96) : '') + '<b>' + n.d + '</b><small>Th' + n.m + '</small></span><span class="nt-chu"><b>' + n.thu + ', ' + ngan(n) + '</b><span>Âm lịch ' + n.al.d + '/' + n.al.m + ', ngày ' + n.canChi.ngay + '</span><span>' + hoa(x.c.cong.join(', ')) + (x.c.tru.length ? '. Lưu ý: ' + x.c.tru.join(', ') : '') + '</span><span>Giờ tốt: ' + n.gioHD.map(function (h) { return h.chi + ' (' + h.gio.replace('-', '–') + 'h)'; }).join(', ') + '</span></span></a></li>';
      }
      function tinh() {
        var a = tuIso(f.a.value) || H, s = so(f.s.value), l = [], i, b = XN.jd(a.d, a.m, a.y), xung = 0, loai = 0; if (s < 1920 || s > 2026) s = 0;
        for (i = 0; i < +f.k.value; i++) { var o = XN.tuJd(b + i), n = XN.ngay(o.d, o.m, o.y), c = XN.cham(n, f.v.value, s); if (c.muc === 'tranh') { loai++; if (c.tranh.some(function (t) { return t.indexOf('xung tuổi') > 0; })) xung++; } l.push({ n: n, c: c }); }
        var nen = l.filter(function (x) { return x.c.muc === 'nen'; }), duoc = l.filter(function (x) { return x.c.muc === 'duoc'; });
        kq.innerHTML = '<p>Có <b>' + nen.length + ' ngày nên chọn</b> và ' + duoc.length + ' ngày dùng được. Đã bỏ ' + loai + ' ngày kỵ hoặc phạm trực' + (xung ? ', trong đó ' + xung + ' ngày xung tuổi ' + XN.canChiNam(s) : '') + '.</p>' +
          (nen.length ? '<h3>Nên chọn</h3><ol class="ds">' + nen.map(the).join('') + '</ol>' : '<p class="loi">Khoảng này không có ngày thật đẹp. Xem các ngày dùng được bên dưới, hoặc tăng số ngày.</p>') +
          (duoc.length ? '<details' + (nen.length ? '' : ' open') + '><summary>' + duoc.length + ' ngày dùng được</summary><ol class="ds">' + duoc.map(the).join('') + '</ol></details>' : '');
      }
      f.onchange = tinh; f.oninput = function (e) { if (e.target.name === 's' && (e.target.value.length === 4 || !e.target.value)) tinh(); }; f.onsubmit = function (e) { e.preventDefault(); tinh(); }; tinh();
    },
    'dem-tet': function (g) {
      var y = XN.sangAm(H.d, H.m, H.y).y + 1, t = XN.sangDuong(1, 1, y); if (+g.dataset.nam) { var tn = XN.sangDuong(1, 1, +g.dataset.nam); if (cach(tn) >= 0) { t = tn; y = +g.dataset.nam; } }
      var moc = Date.UTC(t.y, t.m - 1, t.d) - 7 * 36e5, n = XN.ngay(t.d, t.m, t.y); g.classList.add('dem');
      g.innerHTML = '<p class="dem-dau">Còn bao lâu nữa đến Tết ' + XN.canChiNam(y) + ' ' + y + '?</p><div class="dem-so"><span><b></b>ngày</span><span><b></b>giờ</span><span><b></b>phút</span><span><b></b>giây</span></div><p class="mo">Mùng 1 Tết là ' + n.thu + ', ' + ngan(n) + '. Tính theo giờ Việt Nam.</p><div class="dem-tranh">' + anhCon(y, 230) + '</div>';
      var o = $$('.dem-so b', g), hen; function ve() { var s = Math.max(0, Math.floor((moc - Date.now()) / 1000)); [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60].forEach(function (v, i) { o[i].textContent = i ? hai(v) : v; }); if (!s) { clearInterval(hen); $('.dem-dau', g).textContent = 'Chúc mừng năm mới ' + XN.canChiNam(y) + '!'; } }
      hen = setInterval(ve, 1000); ve();
    },
    'gio-hoang-dao': function (g) {
      g.classList.add('o'); g.innerHTML = '<form class="mau"><label>Ngày<input type="date" min="1900-01-01" max="2100-12-31"></label></form><div class="kq"></div>'; var i = $('input', g); i.value = iso(H);
      function ve() {
        var c = tuIso(i.value); if (!c) return; var n = XN.ngay(c.d, c.m, c.y), nay = cach(c) === 0 ? Math.floor(((H.h + 1) % 24) / 2) : -1, tot = n.gioHD.map(function (h) { return h.chi; });
        $('.kq', g).innerHTML = '<p>' + n.thu + ', ' + ngan(n) + ' (' + tenAm(n.al) + ', ngày ' + n.canChi.ngay + ') có 6 giờ hoàng đạo: <b>' + tot.join(', ') + '</b>.</p><div class="cuon"><table><thead><tr><th>Giờ</th><th>Khoảng giờ</th><th>Loại giờ</th><th>Lục Nhâm</th></tr></thead><tbody>' + n.lucNham.map(function (h, k) { var t = tot.indexOf(h.chi) >= 0; return '<tr class="' + (t ? 'tot' : '') + (k === nay ? ' nay' : '') + '"><td><b>' + h.chi + '</b>' + (k === nay ? ' <small>(lúc này)</small>' : '') + '</td><td>' + h.gio.replace('-', '–') + 'h</td><td>' + (t ? 'Hoàng đạo' : 'Hắc đạo') + '</td><td>' + h.ten + ': ' + h.y + '</td></tr>'; }).join('') + '</tbody></table></div>';
      } i.onchange = ve; ve();
    },
    'xong-dat': function (g) {
      var nam = +g.dataset.nam || 2027; g.classList.add('o');
      g.innerHTML = '<form class="mau"><label>Năm sinh gia chủ<input name="s" type="number" inputmode="numeric" min="1930" max="2010" value="1985"></label></form><div class="kq" aria-live="polite"></div>'; var f = $('form', g);
      function ve() {
        var s = so(f.s.value), l = [], y; if (s < 1930 || s > 2010) return; for (y = nam - 80; y <= nam - 15; y++) l.push(XN.xongDat(y, s, nam)); l.sort(function (a, b) { return b.diem - a.diem || b.nam - a.nam; });
        function h(x) { return '<tr><td><b>' + x.nam + '</b></td><td>' + x.tuoi + '</td><td>' + (hoa(x.ly.join(', ')) || 'Bình hòa') + '</td></tr>'; }
        $('.kq', g).innerHTML = '<div class="co-tranh">' + anhCon(s, 104) + '<p>Gia chủ ' + s + ' là tuổi <b>' + XN.canChiNam(s) + '</b>, mệnh ' + XN.menhNam(s).hanh + '.</p></div><h3>Tuổi hợp xông đất Tết ' + nam + '</h3><div class="cuon"><table><thead><tr><th>Năm sinh</th><th>Tuổi</th><th>Vì sao</th></tr></thead><tbody>' + l.filter(function (x) { return !x.ky; }).slice(0, 8).map(h).join('') + '</tbody></table></div><details><summary>Tuổi nên tránh</summary><div class="cuon"><table><tbody>' + l.slice(-8).reverse().map(h).join('') + '</tbody></table></div></details>';
      } f.oninput = ve; f.onsubmit = function (e) { e.preventDefault(); ve(); }; ve();
    },
    'sao-han': function (g) {
      var nam = +g.dataset.nam || 2027; g.classList.add('o');
      g.innerHTML = '<form class="mau"><label>Năm sinh âm lịch<input name="s" type="number" inputmode="numeric" min="1930" max="2026" value="1990"></label><label>Giới tính<select name="g"><option value="">Nam</option><option value="1">Nữ</option></select></label><label>Xem cho năm<input name="n" type="number" inputmode="numeric" min="2024" max="2050" value="' + nam + '"></label></form><div class="kq" aria-live="polite"></div>'; var f = $('form', g);
      function ve() {
        var s = so(f.s.value), n = so(f.n.value); if (s < 1930 || n < 2024 || n > 2050 || s > n) return; var r = XN.saoHan(s, n, !!f.g.value), m = { good: 'sao tốt', bad: 'sao xấu', mixed: 'sao trung bình' }[r.muc];
        $('.kq', g).innerHTML = '<div class="co-tranh">' + anhCon(s, 104) + '<p class="kq-lon">Sao ' + r.sao + '</p></div><table class="ct"><tbody>' + [['Tuổi', r.canChi + ', ' + r.tuoiMu + ' tuổi mụ'], ['Sao chiếu mệnh', r.sao + ' (' + m + ')'], ['Tam tai', r.tamTai ? 'Có, năm thứ ' + r.tamTai + ' trong 3 năm' : 'Không phạm'], ['Thái Tuế', r.thaiTue ? 'Có (' + r.thaiTue + ')' : 'Không phạm']].map(function (x) { return '<tr><th scope="row">' + x[0] + '</th><td>' + x[1] + '</td></tr>'; }).join('') + '</tbody></table>';
      } f.oninput = ve; f.onsubmit = function (e) { e.preventDefault(); ve(); }; ve();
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

  function chay() {
    duongCu();
    if (!d.documentElement.getAttribute('data-hanh')) d.documentElement.setAttribute('data-hanh', XN.ngay(H.d, H.m, H.y).hanh);
    $$('[data-xn]').forEach(function (g) { var k = KHOI[g.dataset.xn]; if (k) try { k(g); g.classList.add('xong'); } catch (e) { if (window.console) console.error(g.dataset.xn, e); } });
    $$('.khan').forEach(khan); loiCu(); quanhLang(); napCu(d);
    $$('[data-nay]').forEach(function (e) { var n = XN.ngay(H.d, H.m, H.y); e.innerHTML = '<b>' + n.thu + ' ' + n.d + '/' + n.m + '</b>, âm lịch ' + n.al.d + '/' + n.al.m + ', ngày ' + n.canChi.ngay; });
    var mn = $('.nut-menu'), nv = $('.dieu-huong'); if (mn && nv) mn.onclick = function () { var m = nv.classList.toggle('mo'); mn.setAttribute('aria-expanded', m); };
    $$('.nut-chep-lk').forEach(function (b) { b.onclick = function () { chep(b, b.dataset.url || location.href); }; });
    $$('.than-bai table').forEach(function (t) { if (!t.parentNode.classList.contains('cuon') && !t.classList.contains('ct')) { var c = d.createElement('div'); c.className = 'cuon'; t.parentNode.insertBefore(c, t); c.appendChild(t); } });
  }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', chay); else chay();
})();
