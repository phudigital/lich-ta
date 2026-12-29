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
  /* Link xem thử: thêm ?thu=6-2-2027 vào địa chỉ thì cả trang chạy như đang ở ngày đó (giao-dien.js hiện dòng báo). Bot và lúc dựng không có location nên không ảnh hưởng. */
  function homNay() {
    var t = new Date(Date.now() + TZ * 36e5), r = { d: t.getUTCDate(), m: t.getUTCMonth() + 1, y: t.getUTCFullYear(), h: t.getUTCHours(), p: t.getUTCMinutes() },
      x = typeof location === 'object' && location && /[?&]thu=(\d{1,2})-(\d{1,2})-(\d{4})(?:&|$)/.exec(location.search || '');
    if (x && +x[3] >= 1900 && +x[3] <= 2099 && hopLe(+x[1], +x[2], +x[3])) { r.d = +x[1]; r.m = +x[2]; r.y = +x[3]; r.thu = true; }
    return r;
  }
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
  /* Ngày theo việc tương truyền của Trạng Trình Nguyễn Bỉnh Khiêm (docs/NGAY-HOP-TUOI.md). Trúng ngày thì thêm 1 điểm. Mua xe và ký hợp đồng chung một danh sách. */
  var TT = {
    'khai-truong': 'Giáp Tý, Ất Sửu, Bính Dần, Kỷ Tỵ, Canh Ngọ, Tân Mùi, Giáp Tuất, Ất Hợi, Bính Tý, Đinh Sửu, Nhâm Ngọ, Quý Mùi, Giáp Thân, Canh Dần, Tân Mão, Ất Mùi, Kỷ Hợi, Canh Tý, Quý Mão, Bính Ngọ, Nhâm Tý, Giáp Dần, Ất Mão, Kỷ Mùi, Canh Thân, Tân Dậu'.split(', '),
    'cuoi-hoi': 'Bính Dần, Đinh Mão, Bính Tý, Mậu Dần, Kỷ Mão, Bính Tuất, Mậu Tý, Canh Dần, Nhâm Dần, Quý Mão, Ất Tỵ'.split(', '),
    'dong-tho': 'Giáp Tý, Quý Dậu, Mậu Dần, Kỷ Mão, Canh Thìn, Tân Tỵ, Giáp Thân, Bính Tuất, Giáp Ngọ, Bính Thân, Mậu Tuất, Kỷ Hợi, Canh Tý, Giáp Thìn, Quý Sửu'.split(', '),
    'nhap-trach': 'Giáp Tý, Ất Sửu, Bính Dần, Mậu Thìn, Canh Ngọ, Đinh Sửu, Mậu Dần, Ất Dậu, Canh Dần, Nhâm Thìn, Quý Tỵ, Ất Mùi, Nhâm Dần, Quý Mão, Giáp Thìn, Bính Ngọ, Tân Hợi, Quý Sửu, Bính Thìn, Đinh Tỵ, Nhâm Tuất'.split(', '),
    'xuat-hanh': 'Giáp Tý, Ất Sửu, Bính Dần, Đinh Mão, Canh Ngọ, Tân Mùi, Giáp Tuất, Ất Hợi, Đinh Sửu, Kỷ Mão, Giáp Thân, Bính Tuất, Canh Dần, Tân Mão, Giáp Ngọ, Canh Tý, Tân Sửu, Nhâm Dần, Quý Mão, Bính Ngọ, Đinh Mùi, Kỷ Dậu, Quý Sửu, Giáp Dần, Ất Mão, Canh Thân'.split(', '),
    'mua-xe': 'Tân Mùi, Bính Tý, Đinh Sửu, Nhâm Ngọ, Quý Mùi, Giáp Thân, Tân Mão, Nhâm Thìn, Ất Mùi, Canh Tý, Quý Mão, Đinh Mùi, Mậu Thân, Nhâm Tý, Giáp Dần, Ất Mão, Kỷ Mùi, Tân Dậu'.split(', ')
  };
  TT['ky-hop-dong'] = TT['mua-xe'];
  var TT_THO = ['Quý Mùi', 'Ất Mùi', 'Mậu Ngọ'];
  /* Trường Đoản Tinh: tháng âm → ngày âm, kỵ lập khế ước */
  var TT_TINH = { 1: [7, 21], 2: [4, 19], 3: [1, 16], 4: [9, 25], 5: [15, 25], 6: [10, 20], 7: [8, 22], 8: [4, 5, 18, 19], 9: [3, 4, 16, 17], 10: [1, 14], 11: [12, 22], 12: [9, 25] };
  /* namSinh: năm sinh âm lịch (không bắt buộc) để loại ngày xung tuổi. */
  function cham(n, viec, namSinh) {
    var v = VIEC[viec], tru = [], cong = [], tr = [], diem = 0;
    n.ky.forEach(function (k) { if (v.ky.indexOf(k.ten) >= 0) tr.push('phạm ' + k.ten); });
    if (v.tranh.indexOf(n.truc) >= 0) tr.push('trực ' + n.truc + ' nên tránh');
    if (v.can && v.can[n.can]) tr.push(v.can[n.can]);
    if (v.chi && v.chi[n.chi]) tr.push(v.chi[n.chi]);
    if (viec === 'dong-tho' && TT_THO.indexOf(n.canChi.ngay) >= 0) tr.push('ngày ' + n.canChi.ngay + ' kỵ động thổ');
    if (viec === 'ky-hop-dong' && TT_TINH[n.al.m].indexOf(n.al.d) >= 0) tr.push('phạm Trường Đoản Tinh');
    if (namSinh && mod(namSinh + 8 + 6, 12) === n.chi) tr.push('ngày ' + CHI[n.chi] + ' xung tuổi ' + CHI[mod(namSinh + 8, 12)]);
    if (v.tot.indexOf(n.truc) >= 0) { diem += 2; cong.push('trực ' + n.truc + ' hợp việc'); }
    if (n.hoangDao) { diem += 1; cong.push('hoàng đạo ' + n.than); }
    if (n.dongCong.muc === 'good') { diem += 2; cong.push('Đổng Công tốt'); } else if (n.dongCong.muc === 'bad') { diem -= 2; tru.push('Đổng Công chưa tốt'); }
    if (n.saoLoai === 'good') { diem += 1; cong.push('sao ' + n.sao + ' tốt'); } else if (n.saoLoai === 'bad') { diem -= 1; tru.push('sao ' + n.sao + ' xấu'); }
    if (TT[viec] && TT[viec].indexOf(n.canChi.ngay) >= 0) { diem += 1; cong.push('ngày tốt theo Trạng Trình'); }
    return { diem: diem, muc: tr.length ? 'tranh' : diem >= 4 ? 'nen' : diem >= 1 ? 'duoc' : 'thuong', tranh: tr, cong: cong, tru: tru };
  }
  /* Nhận định chung của ngày, theo số việc hợp / phải tránh */
  function danhGia(n) {
    var hop = [], ky = [], kh = [], kk = [];
    Object.keys(VIEC).forEach(function (v) { var c = cham(n, v); if (c.muc === 'nen' || c.muc === 'duoc') { hop.push(VIEC[v].ten); kh.push(v); } else if (c.muc === 'tranh') { ky.push(VIEC[v].ten); kk.push(v); } });
    return { hop: hop, ky: ky, kh: kh, kk: kk, ten: hop.length >= 5 ? 'Ngày tốt' : hop.length >= 2 ? 'Tốt vừa' : ky.length >= 6 ? 'Nên tránh việc lớn' : 'Bình thường', lop: hop.length >= 5 ? 'tot' : hop.length >= 2 ? 'vua' : ky.length >= 6 ? 'xau' : 'vua' };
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
  /* Ngày có hợp người không: ngũ hành của ngày so với mệnh người, ghép với nhận định chung. bac càng nhỏ càng hợp. */
  var QH = ['sinh', 'cung', 'nguoiKhac', 'nguoiSinh', 'khac'];
  var MUC_NGUOI = ['Rất hợp', 'Hợp', 'Dùng được', 'Cân nhắc', 'Không hợp', 'Tránh', 'Xấu nhất'];
  var BANG_NGUOI = { sinh: [0, 1, 2, 5], cung: [0, 1, 2, 5], nguoiKhac: [1, 2, 2, 5], nguoiSinh: [2, 2, 4, 5], khac: [3, 4, 4, 6] };
  function hopNguoi(n, namSinh) {
    var me = menhNam(namSinh).hanh, h = n.hanh, qh = SINH[h] === me ? 'sinh' : h === me ? 'cung' : KHAC[me] === h ? 'nguoiKhac' : SINH[me] === h ? 'nguoiSinh' : 'khac';
    var dg = danhGia(n), xung = mod(namSinh + 14, 12) === n.chi, cot = dg.lop === 'tot' ? 0 : dg.lop === 'xau' ? 3 : dg.hop.length >= 2 ? 1 : 2, m = BANG_NGUOI[qh][cot];
    if (xung && m < 5) m = 5;
    return { muc: MUC_NGUOI[m], m: m, bac: m * 10 + QH.indexOf(qh), qh: qh, hanh: h, menh: me, xung: xung, dg: dg };
  }
  /* Chọn ngày theo việc, có xét mệnh: điểm giữ như cham(), chỉ ngày "nên chọn" mà khắc người thì hạ xuống "dùng được" (ha = true). Không có năm sinh thì y như cham(). */
  function chamNguoi(n, viec, namSinh) {
    var c = cham(n, viec, namSinh); if (!namSinh) return c;
    var h = hopNguoi(n, namSinh); c.qh = h.qh; c.hanh = h.hanh; c.menh = h.menh;
    if (c.muc === 'nen' && h.qh === 'khac') { c.muc = 'duoc'; c.ha = true; }
    return c;
  }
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
    ngay: ngay, thang: thang, homNay: homNay, cham: cham, danhGia: danhGia, hopNguoi: hopNguoi, chamNguoi: chamNguoi, TT: TT, saoHan: saoHan, xongDat: xongDat };
})({"napAm":["Hải Trung Kim","Lư Trung Hỏa","Đại Lâm Mộc","Lộ Bàng Thổ","Kiếm Phong Kim","Sơn Đầu Hỏa","Giản Hạ Thủy","Thành Đầu Thổ","Bạch Lạp Kim","Dương Liễu Mộc","Tuyền Trung Thủy","Ốc Thượng Thổ","Tích Lịch Hỏa","Tùng Bách Mộc","Trường Lưu Thủy","Sa Trung Kim","Sơn Hạ Hỏa","Bình Địa Mộc","Bích Thượng Thổ","Kim Bạch Kim","Phú Đăng Hỏa","Thiên Hà Thủy","Đại Dịch Thổ","Thoa Xuyến Kim","Tang Đố Mộc","Đại Khê Thủy","Sa Trung Thổ","Thiên Thượng Hỏa","Thạch Lựu Mộc","Đại Hải Thủy"],"hoangDao":{"1":{"0":"Thanh Long","1":"Minh Đường","4":"Kim Quỹ","5":"Thiên Đức","7":"Ngọc Đường","10":"Tư Mệnh"},"2":{"2":"Thanh Long","3":"Minh Đường","6":"Kim Quỹ","7":"Thiên Đức","9":"Ngọc Đường","0":"Tư Mệnh"},"3":{"4":"Thanh Long","5":"Minh Đường","8":"Kim Quỹ","9":"Thiên Đức","11":"Ngọc Đường","2":"Tư Mệnh"},"4":{"6":"Thanh Long","7":"Minh Đường","10":"Kim Quỹ","11":"Thiên Đức","1":"Ngọc Đường","4":"Tư Mệnh"},"5":{"8":"Thanh Long","9":"Minh Đường","0":"Kim Quỹ","1":"Thiên Đức","3":"Ngọc Đường","6":"Tư Mệnh"},"6":{"10":"Thanh Long","11":"Minh Đường","2":"Kim Quỹ","3":"Thiên Đức","5":"Ngọc Đường","8":"Tư Mệnh"},"7":{"0":"Thanh Long","1":"Minh Đường","4":"Kim Quỹ","5":"Thiên Đức","7":"Ngọc Đường","10":"Tư Mệnh"},"8":{"2":"Thanh Long","3":"Minh Đường","6":"Kim Quỹ","7":"Thiên Đức","9":"Ngọc Đường","0":"Tư Mệnh"},"9":{"4":"Thanh Long","5":"Minh Đường","8":"Kim Quỹ","9":"Thiên Đức","11":"Ngọc Đường","2":"Tư Mệnh"},"10":{"6":"Thanh Long","7":"Minh Đường","10":"Kim Quỹ","11":"Thiên Đức","1":"Ngọc Đường","4":"Tư Mệnh"},"11":{"8":"Thanh Long","9":"Minh Đường","0":"Kim Quỹ","1":"Thiên Đức","3":"Ngọc Đường","6":"Tư Mệnh"},"12":{"10":"Thanh Long","11":"Minh Đường","2":"Kim Quỹ","3":"Thiên Đức","5":"Ngọc Đường","8":"Tư Mệnh"}},"dongCong":{"1":["bad","bad","bad","bad","good","bad","bad",{"m":"bad","3,9":"good"},"bad",{"m":"bad","7,11":"mixed"},{"m":"bad","4,0":"good","2,0":"good","6,0":"good"},"bad"],"2":["bad","bad","good","mixed",{"m":"bad","9,7":"good"},{"m":"good","6,8":"bad"},"bad",{"m":"mixed","2,10":"bad","8,10":"bad"},"good","bad","bad","mixed"],"3":["bad",{"m":"bad","3,5":"good","5,5":"good"},{"m":"mixed","6,6":"bad","4,6":"bad"},"bad",{"m":"mixed","0,8":"good","2,8":"good","8,8":"good","4,8":"bad","6,8":"bad"},{"m":"mixed","1,9":"good","9,9":"good","7,9":"bad"},"bad",{"m":"mixed","7,11":"bad","3,11":"bad","9,11":"bad"},"mixed","bad",{"m":"mixed","4,2":"good","8,2":"good"},"bad"],"4":["bad",{"m":"mixed","0,6":"good","8,6":"good","2,6":"bad","4,6":"bad"},"mixed","bad","mixed",{"m":"bad","0,10":"mixed"},"bad",{"m":"bad","2,0":"good","4,0":"good","6,0":"good"},"bad","bad",{"m":"mixed","9,3":"good","1,3":"good"},"bad"],"5":[{"m":"bad","0,6":"mixed"},{"m":"mixed","1,7":"bad"},{"m":"mixed","6,8":"bad"},"bad",{"m":"good","2,10":"mixed","8,10":"mixed"},{"m":"mixed","9,11":"bad"},"bad","bad",{"m":"good","8,2":"mixed"},"bad",{"m":"good","4,4":"bad","0,4":"bad"},{"m":"bad","1,5":"good","7,5":"good"}],"6":["bad",{"m":"good","2,8":"bad","6,8":"mixed"},"mixed","mixed",{"m":"mixed","3,11":"good","1,11":"good","5,11":"good","7,11":"bad","9,11":"bad"},{"m":"mixed","2,0":"good","6,0":"good","0,0":"bad","8,0":"bad"},"bad",{"m":"mixed","0,2":"good"},"good",{"m":"mixed","6,4":"bad","4,4":"bad"},{"m":"bad","1,5":"mixed","9,5":"mixed"},{"m":"bad","0,6":"mixed","2,6":"mixed","8,6":"mixed","6,6":"mixed"}],"7":[{"m":"bad","4,8":"mixed"},"mixed","bad","bad",{"m":"mixed","2,0":"good"},"bad","bad",{"m":"mixed","9,3":"good","3,3":"good","1,3":"bad"},"mixed","bad","mixed","mixed"],"8":["bad","good","mixed","mixed",{"m":"mixed","5,1":"bad"},"good","mixed","good","good","mixed","mixed",{"m":"good","4,8":"mixed"}],"9":[{"m":"bad","2,10":"good"},"good","good","mixed","good","mixed","mixed","good","good","mixed","mixed","bad"],"10":["bad","bad","bad",{"m":"mixed","0,2":"good"},"good","mixed",{"m":"bad","1,5":"mixed"},"good",{"m":"mixed","1,7":"bad"},"mixed","good","mixed"],"11":["mixed","good","good","bad","bad","good","mixed",{"m":"good","5,7":"mixed"},"good","mixed","mixed","good"],"12":[{"m":"mixed","1,1":"good","5,1":"good"},"good","mixed",{"m":"mixed","8,4":"good"},"mixed","good",{"m":"mixed","9,7":"good"},"mixed","good","mixed","mixed","mixed"]},"sao":{"Giác":{"rating":"good","animal":"Giác Mộc Giao","summary":"Tốt cho công danh, gặp quý nhân, cưới hỏi; nên tránh mai táng, sửa âm phần."},"Cang":{"rating":"bad","animal":"Cang Kim Long","summary":"Nên giữ mình, chôn cất và hôn nhân đều nên tránh."},"Đê":{"rating":"bad","animal":"Đê Thổ Lạc","summary":"Xấu cho động thổ, hôn nhân, ký kết, xây cất và xuất hành."},"Phòng":{"rating":"good","animal":"Phòng Nhật Thỏ","summary":"Tốt cho điền tài, xây cất, cưới xin và việc gia đình."},"Tâm":{"rating":"bad","animal":"Tâm Nguyệt Hổ","summary":"Bất lợi cho ăn hỏi, cưới xin, kinh doanh và kiện tụng."},"Vĩ":{"rating":"good","animal":"Vĩ Hỏa Hổ","summary":"Tốt cho làm nhà, cưới gả, xuất ngoại, kinh doanh và thăng tiến."},"Cơ":{"rating":"good","animal":"Cơ Thủy Báo","summary":"Tốt cho sự nghiệp, nhà cửa, tiền bạc và âm phần."},"Đẩu":{"rating":"good","animal":"Đẩu Mộc Giải","summary":"Tốt cho hôn nhân, chăn nuôi, cấy gặt, làm nhà và ao hồ."},"Ngưu":{"rating":"bad","animal":"Ngưu Kim Ngưu","summary":"Dễ hao tài, gây dựng và cưới hỏi nên cẩn trọng."},"Nữ":{"rating":"bad","animal":"Nữ Thổ Bức","summary":"Bất lợi cho giao dịch, sinh nở và việc tài chính gia đình."},"Hư":{"rating":"bad","animal":"Hư Nhật Thử","summary":"Chủ tai ương, nên tránh việc tình cảm và việc lớn."},"Nguy":{"rating":"bad","animal":"Nguy Nguyệt Yến","summary":"Kỵ làm nhà, kinh doanh và việc hiếu."},"Thất":{"rating":"good","animal":"Thất Hỏa Trư","summary":"Tốt cho công danh, mở hiệu, làm nhà, hôn nhân."},"Bích":{"rating":"good","animal":"Bích Thủy Dư","summary":"Tốt cho cưới hỏi, sinh con, thương mại, kinh doanh, làm nhà."},"Khuê":{"rating":"mixed","animal":"Khuê Mộc Lang","summary":"Có phần lành cho vợ chồng, nhưng tránh mở hàng, động thổ, đưa ma, sửa mộ."},"Lâu":{"rating":"good","animal":"Lâu Kim Cẩu","summary":"Tốt cho lợp mái, thêm người thêm của, hôn nhân và nhận chức."},"Vị":{"rating":"good","animal":"Vị Thổ Trĩ","summary":"Tốt cho mua bán, xây nhà, cưới hỏi và việc lớn."},"Mão":{"rating":"bad","animal":"Mão Nhật Kê","summary":"Bất lợi cho chăn nuôi, làm nhà, nhận chức và hôn nhân."},"Tất":{"rating":"good","animal":"Tất Nguyệt Ô","summary":"Tốt cho nông trang, nhà cửa, hôn thú và sinh con."},"Chủy":{"rating":"bad","animal":"Chủy Hỏa Hầu","summary":"Dễ vướng cửa quan, hao tài, người có chức nên giữ gìn."},"Sâm":{"rating":"mixed","animal":"Sâm Thủy Viên","summary":"Tốt cho mưu cầu sự nghiệp, mở hiệu, xây nhà; hôn thú cần cân nhắc."},"Tỉnh":{"rating":"good","animal":"Tỉnh Mộc Hãn","summary":"Tốt cho thi cử, trồng trọt, chăn nuôi, làm nhà, hôn thú; tránh việc tang."},"Quỷ":{"rating":"bad","animal":"Quỷ Kim Dương","summary":"Xấu cho làm nhà, cưới xin; chỉ lợi việc hiếu tang."},"Liễu":{"rating":"bad","animal":"Liễu Thổ Chương","summary":"Nhiều nguy nan, hao tài tổn sức, nên giữ an ổn."},"Tinh":{"rating":"mixed","animal":"Tinh Nhật Mã","summary":"Tránh hợp hôn; tốt hơn cho làm nhà và công danh."},"Trương":{"rating":"good","animal":"Trương Nguyệt Lộc","summary":"Tốt cho làm nhà, cưới hỏi, mở hàng, nhập học và tang ma."},"Dực":{"rating":"bad","animal":"Dực Hỏa Xà","summary":"Kỵ làm nhà và việc nam nữ; cần giữ nề nếp."},"Chẩn":{"rating":"good","animal":"Chẩn Thủy Dẫn","summary":"Tốt cho thăng quan, việc hiếu, việc hôn và kinh doanh."}},"ky":{"duongCong":{"1":[13],"2":[11],"3":[9],"4":[7],"5":[5],"6":[3],"7":[8,29],"8":[27],"9":[25],"10":[23],"11":[21],"12":[19]},"vangVong":{"1":2,"2":5,"3":8,"4":11,"5":3,"6":6,"7":9,"8":0,"9":4,"10":7,"11":10,"12":1},"thienHoa":{"1":0,"2":3,"3":6,"4":9,"5":0,"6":3,"7":6,"8":9,"9":0,"10":3,"11":6,"12":9},"diaHoa":{"1":5,"2":6,"3":2,"4":8,"5":3,"6":9,"7":4,"8":10,"9":5,"10":11,"11":0,"12":6},"hoaTai":{"1":1,"2":7,"3":2,"4":8,"5":3,"6":9,"7":4,"8":10,"9":5,"10":11,"11":0,"12":6},"thienCuong":{"1":5,"2":0,"3":7,"4":2,"5":9,"6":4,"7":11,"8":6,"9":1,"10":8,"11":3,"12":10},"nguyetDuc":{"1":11,"2":10,"3":9,"4":8,"5":7,"6":6,"7":5,"8":4,"9":3,"10":2,"11":1,"12":0}},"lucNham":[{"name":"Đại An","level":"good","element":"Mộc","summary":"Bình an, hợp việc chắc chắn, cầu ổn định và gặp quý nhân."},{"name":"Lưu Niên","level":"bad","element":"Thủy","summary":"Việc dễ chậm, tin tức muộn, nên giữ nhịp và tránh vội vàng."},{"name":"Tốc Hỷ","level":"good","element":"Hỏa","summary":"Có tin vui, hợp gặp gỡ, cầu tài, xuất hành việc cần nhanh."},{"name":"Xích Khẩu","level":"bad","element":"Kim","summary":"Dễ sinh tranh cãi, nên cẩn trọng lời nói, giấy tờ và kiện tụng."},{"name":"Tiểu Cát","level":"good","element":"Thủy","summary":"Cát lành vừa phải, hợp giao dịch nhỏ, gặp người, tìm tin."},{"name":"Không Vong","level":"bad","element":"Thổ","summary":"Việc dễ rỗng kết quả, hạn chế khởi sự lớn hoặc cầu chắc thắng."}],"lucDieu":{"Đại An":"Ngày thiên về ổn định, nên chọn việc chắc chắn, cầu bình an.","Lưu Niên":"Việc dễ chậm, hợp rà soát, giữ nhịp và tránh quyết định vội.","Tốc Hỷ":"Tốt cho tin vui, gặp gỡ, liên hệ, khai mở việc cần tiến nhanh.","Xích Khẩu":"Dễ phát sinh lời qua tiếng lại, nên giữ lời nói và giấy tờ rõ ràng.","Tiểu Cát":"Cát nhẹ, hợp việc vừa phải, giao dịch nhỏ, thăm hỏi, khởi sự gọn.","Không Vong":"Nên thận trọng, hạn chế việc lớn hoặc việc cần kết quả chắc chắn."}});
if (typeof module !== 'undefined') module.exports = XN;
