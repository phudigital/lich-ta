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
/* Giao diện: mỗi khối <div data-xn="ten"> trong trang được dựng thành một công cụ. Mọi phép tính chạy trên máy người xem. */
(function () {
  'use strict';
  var d = document, H = XN.homNay(), Q = {}, nut = '<button type="button" class="nut';
  /* Hình nằm cạnh tệp này: tranh/*.svg (con giáp) và cu-do/*.svg (cụ đồ). CU là các hình cụ đã có, BAI là dáng riêng của từng bài (dáng đầu bài, dáng ô lời), dung.mjs điền; hình chưa có thì chỗ đó giữ cuốn sách. */
  var GOC = d.currentScript ? d.currentScript.src.replace(/[^\/]*$/, '') : '/', CU = ['ao-lang', 'cau-ca', 'cham-cay', 'chep-sach', 'chi-duong', 'cho-chu', 'cho', 'dan-do-doi-tre', 'dat-tre-qua-cau', 'day-thu-phap', 'day-tre', 'di-cho', 'dien-thoai', 'dong-tho', 'dong-vien', 'duong-sinh', 'giup-tra-lich', 'goi-video', 'khac-van', 'khai-truong', 'khan', 'khong-thay', 'li-xi', 'mai-muc', 'mat', 'may-tinh', 'ngam-trang', 'ngay-thuong', 'ngay-tot', 'ngay-tranh', 'quet-san', 'ru-chau', 'tet', 'thuy-dinh-trong', 'tuong-nho', 'viet-cau-doi', 'xach-do', 'xe-moi', 'xem-ngay-giup-lang', 'xep-nam-mau'], BAI = {"12-con-giap":["khac-van"],"12-truc":["ngay-thuong"],"2027-la-nam-con-gi":["khac-van"],"24-tiet-khi":["cho"],"banh-chung-banh-tet":["di-cho"],"bao-sai-ban-tho":["khan"],"boc-bat-huong":["khan"],"can-chi-la-gi":["day-tre"],"canh-ba-la-may-gio":["ngam-trang"],"cau-chuc-tet":["viet-cau-doi"],"cay-neu-ngay-tet":["tet"],"co-tang-nen-kieng-gi":["tuong-nho"],"cung-giao-thua-may-gio-2027":["khan"],"cung-ong-tao-ngay-nao-2027":["khan"],"dam-ngo-la-gi":["dan-do-doi-tre"],"dong-chi-2027":["chep-sach"],"duong-cong-ky-nhat-2027":["ngay-tranh"],"gio-dan-la-may-gio":["duong-sinh"],"gio-luc-nham-khong-minh":["giup-tra-lich"],"gio-to-hung-vuong-2027":["khan"],"gio-ty-la-may-gio":["chep-sach"],"ha-chi-2027":["cau-ca","duong-sinh"],"hoang-oc-la-gi":["giup-tra-lich"],"khai-but-dau-nam-2027":["cho-chu"],"kieng-ky-ngay-tet":["ngay-tranh"],"kim-lau-la-gi":["ngay-thuong","dong-vien"],"lap-dong-2027":["quet-san"],"lap-xuan-2027":["cham-cay"],"le-lai-mat":["dan-do-doi-tre"],"le-vu-lan-2027":["goi-video","tuong-nho"],"li-xi-tet":["li-xi"],"lich-nghi-le-2027":["dien-thoai"],"lich-nghi-tet-2027":["tet"],"mam-ngu-qua-ngay-tet":["di-cho"],"menh-hoa-hop-mau-gi":["xep-nam-mau"],"menh-kim-hop-mau-gi":["xep-nam-mau"],"menh-moc-hop-mau-gi":["xep-nam-mau","cham-cay"],"menh-theo-nam-sinh":["xep-nam-mau","giup-tra-lich"],"menh-tho-hop-mau-gi":["xep-nam-mau","dong-tho"],"menh-thuy-hop-mau-gi":["xep-nam-mau","cau-ca"],"mung-1-den-mung-10-tet-2027":["tet"],"mung-1-kieng-gi":["ngay-tranh"],"mung-tho-bao-nhieu-tuoi":["goi-video"],"nam-2027-co-30-tet-khong":["giup-tra-lich"],"nam-nhuan-la-nam-nao":["dien-thoai"],"ngay-dep-thang-1-2027":["ngay-tot"],"ngay-dep-thang-2-2027":["ngay-tot"],"ngay-hoang-dao-hac-dao":["ngay-tot"],"ngay-ram-la-ngay-nao":["ngam-trang"],"ngay-tam-nuong-nguyet-ky-2027":["dat-tre-qua-cau"],"ngay-tot-cat-toc-2027":["ngay-tot"],"ngay-tot-cuoi-hoi-2027":["dan-do-doi-tre"],"ngay-tot-dong-tho-2027":["dong-tho"],"ngay-tot-khai-truong-2027":["khai-truong"],"ngay-tot-ky-hop-dong-2027":["mai-muc"],"ngay-tot-mua-xe-2027":["xe-moi"],"ngay-tot-nhap-trach-2027":["xach-do"],"ngay-tot-xuat-hanh-dau-nam-2027":["chi-duong"],"ngay-via-than-tai-2027":["khai-truong"],"ngu-hanh-tuong-sinh-tuong-khac":["xep-nam-mau","day-thu-phap"],"nhi-thap-bat-tu":["ngay-thuong"],"ram-thang-7-2027":["khan"],"ram-thang-chap-2027":["khan"],"sinh-con-nam-2027":["ru-chau"],"sinh-nam-1940-1949-menh-gi":["chep-sach"],"sinh-nam-1950-1959-menh-gi":["chep-sach"],"sinh-nam-1960-1969-menh-gi":["chep-sach"],"sinh-nam-1970-1979-menh-gi":["chep-sach"],"sinh-nam-1980-1989-menh-gi":["may-tinh"],"sinh-nam-1990-1999-menh-gi":["may-tinh"],"sinh-nam-2000-2009-menh-gi":["day-thu-phap"],"sinh-nam-2010-2019-menh-gi":["day-tre"],"tam-hop":["dan-do-doi-tre"],"tam-tai-2027":["dat-tre-qua-cau","dong-vien"],"tet-doan-ngo-2027":["di-cho"],"tet-han-thuc-2027":["di-cho"],"tet-nguyen-dan-2028":["dien-thoai"],"tet-nguyen-tieu-2027":["cho-chu"],"tet-trung-thu-2027":["ngam-trang"],"thang-chap-la-thang-may":["quet-san"],"thang-gieng-la-thang-may":["cham-cay"],"thang-nhuan-am-lich":["dien-thoai"],"thap-huong-may-nen":["khan"],"tiet-thanh-minh-2027":["tuong-nho"],"trap-hoi-gom-nhung-gi":["dan-do-doi-tre"],"tu-hanh-xung":["ngay-tranh"],"tuoi-lam-nha-2027":["xem-ngay-giup-lang"],"tuoi-mu-la-gi":["day-tre"],"xa-tang-la-gi":["tuong-nho"]};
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

/* ===== 12 công cụ thêm (dung.mjs chèn tệp này vào trong giao-dien.js, trước chay()). Phần tính ở cong-cu-tinh.js, gọi qua XN.cc. ===== */
  var C = XN.cc, DO_ = '#b3261a', MUC = '#1b1a18', VANG = '#f3b61f', XANH = '#1f6b52', CHAM = '#27466b', GIAY = '#fdfdf9';
  function sach(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function thu(n) { return XN.THU[(XN.jd(n.d, n.m, n.y) + 1) % 7]; }
  function du(n) { return thu(n) + ', ' + ngan(n); }
  function am(n) { return XN.sangAm(n.d, n.m, n.y); }
  function so3(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  function chon(a, v) { return a.map(function (x) { return '<option value="' + x[0] + '"' + (String(x[0]) === String(v) ? ' selected' : '') + '>' + x[1] + '</option>'; }).join(''); }
  /* Ô nhập ngày ba khoang: gõ được trên mọi máy, không lẫn tháng/ngày */
  function oNgay(k, nhan, n) { return '<fieldset class="ngay3 rong"><legend>' + nhan + '</legend>' + [['d', 'Ngày', n.d, 1, 31], ['m', 'Tháng', n.m, 1, 12], ['y', 'Năm', n.y, 1900, 2100]].map(function (x) { return '<label>' + x[1] + '<input name="' + k + x[0] + '" type="number" inputmode="numeric" min="' + x[3] + '" max="' + x[4] + '" value="' + x[2] + '"></label>'; }).join('') + '</fieldset>'; }
  function lay(f, k) { var n = { d: so(f[k + 'd'].value), m: so(f[k + 'm'].value), y: so(f[k + 'y'].value) }; return XN.hopLe(n.d, n.m, n.y) && n.y >= 1900 && n.y <= 2100 ? n : null; }
  function dat(f, k, n) { f[k + 'd'].value = n.d; f[k + 'm'].value = n.m; f[k + 'y'].value = n.y; }
  var SAI = '<p class="loi-nhap">Ngày này không có thật, hoặc nằm ngoài khoảng 1900 đến 2100. Bạn xem lại ba ô ở trên.</p>';
  function gioi(k, v, nhan) { return '<label>' + (nhan || 'Giới tính') + '<select name="' + k + '">' + chon([['', 'Nam'], ['1', 'Nữ']], v) + '</select></label>'; }
  function hang(a) { return '<table class="ct"><tbody>' + a.filter(Boolean).map(function (x) { return '<tr><th scope="row">' + x[0] + '</th><td>' + x[1] + '</td></tr>'; }).join('') + '</tbody></table>'; }
  function bang(dau, a) { return '<div class="cuon"><table><thead><tr>' + dau.map(function (x) { return '<th>' + x + '</th>'; }).join('') + '</tr></thead><tbody>' + a.map(function (r) { return '<tr' + (r.lop ? ' class="' + r.lop + '"' : '') + '>' + r.map(function (x) { return '<td>' + x + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>'; }
  function moc(k, t) { return '<span class="moc ' + (k > 0 ? 'tot' : k < 0 ? 'xau' : 'vua') + '">' + t + '</span>'; }
  /* Dựng khung: form + kết quả + hàng nút chép/chia sẻ. ve(f, kq) trả chữ để chép, hoặc '' khi chưa có kết quả. link(f) nếu có thì trả "?…" để người nhận mở ra đúng kết quả đang xem. */
  function dung(g, form, ve, them, link) {
    var f, kq, chu = ''; g.classList.add('o', 'cc');
    g.innerHTML = '<form class="mau">' + form + '</form><div class="kq" aria-live="polite"></div><div class="hang cc-nut" hidden>' + nut + '" data-chep>Chép kết quả</button>' + nut + '" data-chia>Chia sẻ</button>' + (them || '') + '</div>';
    f = $('form', g); kq = $('.kq', g);
    function lam() { chu = ve(f, kq) || ''; $('.cc-nut', g).hidden = !chu; }
    function diaChi() { return TRANG + (link ? link(f) : location.search); }
    $('[data-chep]', g).onclick = function () { chep(this, chu + '\n' + diaChi()); };
    var b = $('[data-chia]', g); if (!navigator.share) b.remove(); else b.onclick = function () { navigator.share({ title: d.title, text: chu, url: diaChi() }).catch(function () {}); };
    f.oninput = lam; f.onsubmit = function (e) { e.preventDefault(); lam(); }; lam(); return { f: f, lam: lam };
  }
  function taiTep(ten, loai, nd) { var b = nd instanceof Blob ? nd : new Blob([nd], { type: loai }), a = d.createElement('a'); a.href = URL.createObjectURL(b); a.download = ten; d.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000); }
  function tabs(g, ten, doi) { var o = $('.tab', g); $$('.nut', o).forEach(function (b) { b.setAttribute('aria-pressed', b.classList.contains('chon')); b.onclick = function () { $$('.nut', o).forEach(function (x) { var c = x === b; x.classList.toggle('chon', c); x.setAttribute('aria-pressed', c); }); doi(b.dataset.v); }; }); }
  function tab(a, c) { return '<div class="tab tab' + a.length + '">' + a.map(function (x) { return nut + (x[0] === c ? ' chon' : '') + '" data-v="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div>'; }
  var MAU_MENH = { Kim: ['trắng, bạc, xám', 'vàng, nâu đất', 'đỏ, hồng, cam'], 'Mộc': ['xanh lá', 'đen, xanh dương', 'trắng, bạc'], 'Thủy': ['đen, xanh dương', 'trắng, bạc', 'vàng, nâu đất'], 'Hỏa': ['đỏ, hồng, tím, cam', 'xanh lá', 'đen, xanh dương'], 'Thổ': ['vàng, nâu đất', 'đỏ, hồng, tím, cam', 'xanh lá'] };
  var MAU_O = { 'trắng': '#fdfdf9', 'bạc': '#d3d5d6', 'xám': '#94979a', 'vàng': '#f3b61f', 'nâu đất': '#7a4a2a', 'đỏ': '#d2391f', 'hồng': '#e58a94', 'cam': '#e07b2a', 'xanh lá': '#2f8f6b', 'đen': '#1b1a18', 'xanh dương': '#33558b', 'tím': '#6d4a86' };
  function oMau(s) { return s.split(', ').map(function (x) { return '<span class="o-mau"><i style="background:' + MAU_O[x] + '"></i>' + x + '</span>'; }).join(' '); }

  /* ---------- 1. Xin chữ ông Đồ ---------- */
  var CHU = [['Phúc', 'Nhà có người chờ cơm là đã có phúc.'], ['Lộc', 'Lộc đến từ việc nhỏ làm đều mỗi ngày.'], ['Thọ', 'Ăn chậm, ngủ sớm, cười nhiều.'], ['An', 'Trong nhà êm thì ra ngõ cũng vững.'], ['Tâm', 'Làm gì cũng để lòng mình vào đó.'], ['Đức', 'Để lại cho con cháu thứ này là bền nhất.'], ['Nhẫn', 'Chậm một nhịp, bớt được một câu lỡ lời.'], ['Trí', 'Mỗi ngày thêm một trang sách.'], ['Hiếu', 'Gọi về nhà một cuộc, chẳng tốn mấy phút.'], ['Phát', 'Buôn may bán đắt, giữ được chữ tín.'], ['Vượng', 'Cửa nhà đông vui, bếp lửa ấm.'], ['Hỷ', 'Có chuyện vui nhớ kể cho cả nhà.']];
  var DOI = [['Thịt mỡ dưa hành câu đối đỏ', 'Cây nêu tràng pháo bánh chưng xanh'], ['Tân niên hạnh phúc bình an tiến', 'Xuân nhật vinh hoa phú quý lai'], ['Phúc sinh lễ nghĩa gia đường thịnh', 'Lộc tiến vinh hoa phú quý xuân'], ['Xuân về nhà cửa thêm tươi mới', 'Tết đến cháu con lại sum vầy']];
  var CHUC = { 'Ông bà': 'Cháu chúc ông bà năm mới mạnh khỏe, ăn ngon ngủ yên, vui vầy cùng con cháu.', 'Bố mẹ': 'Con chúc bố mẹ năm mới khỏe mạnh, bớt lo cho tụi con, thêm nhiều ngày thảnh thơi.', 'Thầy cô': 'Em chúc thầy cô năm mới dồi dào sức khỏe, vững tay chèo, thêm nhiều lứa học trò ngoan.', 'Bạn bè': 'Chúc bạn năm mới việc trôi, tiền tới, tối ngủ ngon, cuối tuần có người rủ đi chơi.', 'Khách hàng': 'Kính chúc anh chị năm mới mạnh khỏe, công việc hanh thông, cửa nhà ấm êm.', 'Người thương': 'Chúc mình năm mới bình an. Tết này, Tết sau và những Tết sau nữa vẫn về chung một nhà.' };
  var HOA_TIET = [['banh-chung', 'Bánh chưng'], ['canh-dao-lo', 'Lọ hoa đào'], ['den-long', 'Đèn lồng'], ['phong-bao', 'Phong bao'], ['ca-chep', 'Cá chép'], ['', 'Không hình']];
  var khoAnh = {};
  function napAnh(t) {
    if (!t) return Promise.resolve(null); if (khoAnh[t]) return khoAnh[t];
    return (khoAnh[t] = fetch(GOC + 'tranh/canh/' + t + '.svg').then(function (r) { if (!r.ok) throw 0; return r.text(); }).then(function (s) {
      var m = /viewBox="([^"]+)"/.exec(s), v = m[1].split(/[\s,]+/).map(Number); if (!/<svg[^>]*\swidth=/.test(s)) s = s.replace('<svg', '<svg width="' + v[2] + '" height="' + v[3] + '"');
      return new Promise(function (ok) { var i = new Image(); i.onload = function () { i.tl = v[2] / v[3]; ok(i); }; i.onerror = function () { ok(null); }; i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s); });
    }).catch(function () { delete khoAnh[t]; return null; }));
  }
  function xinChu(g) {
    var L = docLk('xin-chu'), kieu = L.kieu || 'chu', luot = 0, W = 1080, HH = 1350, nam = H.m > 2 || am(H).y === H.y ? am(H).m >= 11 ? am(H).y + 1 : am(H).y : H.y; g.classList.add('o', 'cc');
    g.innerHTML = tab([['chu', 'Xin một chữ'], ['doi', 'Câu đối'], ['thiep', 'Thiệp chúc']], kieu) + '<div class="xc"><form class="mau"><div class="rong xc-chu" data-k="chu"><p class="nhan-o">Chọn một chữ</p><div class="hang">' + CHU.map(function (x, i) { return nut + (i ? '' : ' chon') + '" data-chu="' + x[0] + '">' + x[0] + '</button>'; }).join('') + '</div></div><label class="rong" data-k="chu">Hoặc gõ chữ bạn muốn<input name="t" maxlength="14" placeholder="Bình An" autocomplete="off"></label>' +
      '<label class="rong" data-k="doi" hidden>Câu đối<select name="doi">' + DOI.map(function (x, i) { return '<option value="' + i + '">' + x[0] + '</option>'; }).join('') + '<option value="x">Tự gõ</option></select></label><label class="rong" data-k="doix" hidden>Vế trên, 4 đến 8 chữ<input name="v1" maxlength="60" value="' + DOI[3][0] + '"></label><label class="rong" data-k="doix" hidden>Vế dưới, bằng số chữ vế trên<input name="v2" maxlength="60" value="' + DOI[3][1] + '"></label>' +
      '<label data-k="thiep" hidden>Gửi cho<select name="ai">' + Object.keys(CHUC).map(function (x) { return '<option>' + x + '</option>'; }).join('') + '</select></label><label class="rong" data-k="thiep" hidden>Lời chúc<textarea name="loi" rows="4" maxlength="180">' + CHUC['Ông bà'] + '</textarea></label>' +
      '<label class="rong">Tên người nhận<input name="ten" maxlength="34" placeholder="Gia đình bác Ba" autocomplete="off"></label><label>Màu giấy<select name="giay"><option value="do">Đỏ điều</option><option value="vang">Vàng hòe</option><option value="diep">Giấy điệp</option></select></label><label>Hình<select name="hinh">' + chon(HOA_TIET, L.hinh === 'khong' ? '' : L.hinh || 'banh-chung') + '</select></label></form>' +
      '<div class="xc-anh"><canvas width="' + W + '" height="' + HH + '" role="img"></canvas><p class="mo xc-loi" aria-live="polite"></p><div class="hang">' + nut + ' chinh" data-tai>Tải ảnh về</button>' + nut + '" data-chia>Gửi cho bạn bè</button>' + nut + '" data-lk>Chép link mẫu này</button></div></div></div>';
    var f = $('form', g), cv = $('canvas', g), x = cv.getContext('2d'), chu = 'Phúc';
    var GI = { do: ['#b3261a', '#f8cf58', '#1b1a18', '#fdfdf9'], vang: ['#f3b61f', '#1b1a18', '#b3261a', '#1b1a18'], diep: ['#fdfdf9', '#1b1a18', '#b3261a', '#403d37'] };
    function rang(cx, y, r, n, m) { for (var i = 0; i < n; i++) { x.beginPath(); x.arc(cx + (i - (n - 1) / 2) * m, y, r, 0, 7); x.fill(); } }
    function khungGo(a, b, w, h, day, mau) { x.strokeStyle = mau; x.lineJoin = 'round'; x.lineWidth = day; x.beginPath(); [[a, b + 3], [a + w * .3, b - 2], [a + w * .62, b + 3], [a + w, b], [a + w - 3, b + h * .35], [a + w + 2, b + h * .7], [a + w, b + h], [a + w * .6, b + h + 3], [a + w * .25, b + h - 2], [a, b + h], [a + 3, b + h * .6], [a - 2, b + h * .3]].forEach(function (p, i) { x[i ? 'lineTo' : 'moveTo'](p[0], p[1]); }); x.closePath(); x.stroke(); }
    function vuaCo(t, co, rong, dam) { do { x.font = dam + ' ' + co + 'px Phudu, "Be Vietnam Pro", sans-serif'; co -= 6; } while (x.measureText(t).width > rong && co > 24); return co + 6; }
    function gay(t, rong) { var l = [], c = ''; t.split(/\s+/).forEach(function (w) { var n = c ? c + ' ' + w : w; if (x.measureText(n).width > rong && c) { l.push(c); c = w; } else c = n; }); if (c) l.push(c); return l; }
    function ve(p, anh) {
      var m = GI[f.giay.value], ten = f.ten.value.trim(), day = HH - 74; x.clearRect(0, 0, W, HH); x.textAlign = 'center'; x.textBaseline = 'alphabetic';
      x.fillStyle = kieu === 'doi' ? '#f3f4ee' : m[0]; x.fillRect(0, 0, W, HH); khungGo(26, 26, W - 52, HH - 52, 16, MUC); khungGo(52, 52, W - 104, HH - 104, 5, kieu === 'doi' ? MUC : m[1]);
      x.save(); x.beginPath(); x.rect(0, 0, W, 90 + (HH - 90) * p); x.clip();
      if (kieu === 'doi') {
        var c = DOI[f.doi.value] || [f.v1.value, f.v2.value];
        [[W - 300, c[0]], [90, c[1]]].forEach(function (z) {
          var w = z[1].trim().split(/\s+/).slice(0, 8), b = 210, t = 96, h = 1010, s = h / Math.max(w.length, 1); x.fillStyle = m[0]; x.fillRect(z[0], t, b, h + 40); khungGo(z[0], t, b, h + 40, 9, MUC); khungGo(z[0] + 16, t + 16, b - 32, h + 8, 3, m[1]); x.fillStyle = m[1];
          w = w.map(hoa); var co = Math.min.apply(null, w.map(function (q) { return vuaCo(q, Math.min(s * .62, 92), b - 48, 800); })); x.font = '800 ' + co + 'px Phudu, sans-serif'; w.forEach(function (q, i) { x.fillText(q, z[0] + b / 2, t + 26 + s * (i + .66)); });
        });
        if (anh) { var r = 380, k = r / anh.tl; if (k > 520) { k = 520; r = k * anh.tl; } x.drawImage(anh, W / 2 - r / 2, 640 - k / 2, r, k); }
        x.fillStyle = MUC; vuaCo('Xuân ' + XN.canChiNam(nam), 60, 380, 800); x.fillText('Xuân ' + XN.canChiNam(nam), W / 2, 250); if (ten) { vuaCo(ten, 44, 390, 700); x.fillText(ten, W / 2, 1030); }
      } else {
        x.fillStyle = m[1]; rang(W / 2, 118, 7, 9, 34);
        if (kieu === 'chu') {
          var t = (f.t.value.trim() || chu), hs = gay2(t), cao = anh ? 600 : 760, y0 = 180, s2 = cao / hs.length; hs.forEach(function (q, i) { var co = vuaCo(q, Math.min(s2 * .86, 460), W - 220, 800); x.fillText(q, W / 2, y0 + s2 * (i + .5) + co * .36); });
        } else {
          vuaCo('Chúc mừng năm mới', 104, W - 200, 800); x.fillText('Chúc mừng năm mới', W / 2, 252); x.font = '600 46px "Be Vietnam Pro", sans-serif'; x.fillStyle = m[3]; var dg = gay(f.loi.value.trim(), W - 240).slice(0, 7), y1 = 300 + (anh ? 490 : 880) / 2 - dg.length * 33 + 46; dg.forEach(function (q, i) { x.fillText(q, W / 2, y1 + i * 66); });
        }
        if (anh) { var a = 640, b2 = a / anh.tl; if (b2 > 330) { b2 = 330; a = b2 * anh.tl; } x.fillStyle = '#fcefc4'; x.fillRect(74, 806, W - 148, 350); khungGo(74, 806, W - 148, 350, 7, MUC); x.drawImage(anh, W / 2 - a / 2, 816 + (330 - b2), a, b2); }
        x.fillStyle = m[1]; var cuoi = (ten ? (kieu === 'thiep' ? 'Gửi ' : 'Tặng ') + ten : 'Xuân ' + XN.canChiNam(nam) + ' ' + nam); vuaCo(cuoi, 54, W - 200, 700); x.fillText(cuoi, W / 2, 1216);
      }
      x.restore(); x.font = '700 38px Phudu, sans-serif'; x.fillStyle = kieu === 'doi' ? MUC : m[1]; x.fillText('LichXua.com', W / 2, day - 4);
    }
    function gay2(t) { var w = t.split(/\s+/); return w.length > 1 && t.length > 6 ? w.length > 3 ? [w.slice(0, Math.ceil(w.length / 2)).join(' '), w.slice(Math.ceil(w.length / 2)).join(' ')] : w : [t]; }
    function lam(dong) {
      var l = ++luot, c = CHU.filter(function (z) { return z[0] === chu; })[0], t = f.t.value.trim(); cv.setAttribute('aria-label', kieu === 'chu' ? 'Chữ ' + (t || chu) + ' viết trên giấy' : kieu === 'doi' ? 'Đôi câu đối Tết' : 'Thiệp chúc Tết');
      $('.xc-loi', g).textContent = kieu === 'chu' && c && !t ? 'Ông Đồ dặn kèm: ' + c[1] : ''; var fs = d.fonts && d.fonts.load ? Promise.all([d.fonts.load('800 80px Phudu', 'Phúcạ'), d.fonts.load('600 46px "Be Vietnam Pro"', 'Chúcạ')]).catch(function () {}) : Promise.resolve();
      Promise.all([napAnh(f.hinh.value), fs]).then(function (r) {
        if (l !== luot) return; if (!dong || (window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches)) return ve(1, r[0]);
        var t0 = 0; requestAnimationFrame(function b(n) { if (l !== luot) return; t0 = t0 || n; var p = Math.min(1, (n - t0) / 900); ve(p, r[0]); if (p < 1) requestAnimationFrame(b); }); setTimeout(function () { if (l === luot) ve(1, r[0]); }, 1300);
      });
    }
    function hien() { $$('[data-k]', f).forEach(function (o) { var k = o.dataset.k; o.hidden = k === 'doix' ? kieu !== 'doi' || f.doi.value !== 'x' : k !== kieu; }); }
    tabs(g, '', function (v) { kieu = v; hien(); lam(1); });
    $$('[data-chu]', f).forEach(function (b) { b.onclick = function () { chu = b.dataset.chu; f.t.value = ''; $$('[data-chu]', f).forEach(function (o) { o.classList.toggle('chon', o === b); }); lam(1); }; });
    f.oninput = function (e) { if (e.target === f.ai) f.loi.value = CHUC[f.ai.value]; if (e.target === f.t) $$('[data-chu]', f).forEach(function (o) { o.classList.toggle('chon', !f.t.value.trim() && o.dataset.chu === chu); }); hien(); lam(); }; f.onsubmit = function (e) { e.preventDefault(); lam(1); };
    function xuat(cb) { cv.toBlob(function (b) { cb(b); }, 'image/png'); }
    $('[data-tai]', g).onclick = function () { xuat(function (b) { taiTep('lichxua-' + kieu + '.png', 'image/png', b); }); };
    var cs = $('[data-chia]', g); if (!navigator.share || !navigator.canShare) cs.remove(); else cs.onclick = function () { xuat(function (b) { var t = new File([b], 'lichxua-' + kieu + '.png', { type: 'image/png' }), o = { files: [t], text: 'Xin chữ ông Đồ ở ' + location.href.split('?')[0] }; if (!navigator.canShare(o)) o = { url: location.href, title: d.title }; navigator.share(o).catch(function () {}); }); };
    /* Link chỉ mang kiểu, chữ, câu đối có sẵn, màu giấy và hình. Tên người nhận và lời tự gõ không đưa vào link. */
    $('[data-lk]', g).onclick = function () { chep(this, duongLk('xin-chu', { kieu: kieu, chu: kieu === 'chu' ? f.t.value.trim() || chu : '', doi: kieu === 'doi' && f.doi.value !== 'x' ? f.doi.value : '', giay: f.giay.value, hinh: f.hinh.value || 'khong' })); };
    if (L.giay) f.giay.value = L.giay; if (L.doi) f.doi.value = L.doi; if (L.chu) { var co = $$('[data-chu]', f).filter(function (b) { return b.dataset.chu === L.chu; })[0]; if (co) co.onclick(); else { f.t.value = L.chu; $$('[data-chu]', f).forEach(function (o) { o.classList.remove('chon'); }); } }
    hien(); lam(1);
  }

  /* ---------- 3. Thước Lỗ Ban ---------- */
  function loBan(g) {
    var MAU_ = [['Cửa một cánh', 810], ['Cửa cao', 2125], ['Cửa sổ', 1070], ['Bàn thờ ngang', 1530], ['Bàn thờ sâu', 610], ['Mặt bếp cao', 810]], v = Math.round((docLk('lo-ban').cm || 81) * 10), L = [52, 42, 38]; g.classList.add('o', 'cc');
    g.innerHTML = '<form class="mau"><label class="rong">Kích thước cần đo, tính bằng cm<input name="v" type="number" inputmode="decimal" min="2" max="2000" step="0.1" value="' + v / 10 + '"></label><div class="hang rong">' + MAU_.map(function (m) { return nut + ' gon" data-mm="' + m[1] + '">' + m[0] + ' ' + String(m[1] / 10).replace('.', ',') + '</button>'; }).join('') + '</div></form><div class="lb-thuoc" tabindex="0" role="slider" aria-label="Kéo thước để đổi kích thước" aria-valuemin="20" aria-valuemax="20000"></div><p class="mo">Kéo ngang trên thước để dò số. Khoảng đỏ là khoảng thợ chuộng, khoảng đen thì thường né.</p><div class="kq" aria-live="polite"></div><div class="hang cc-nut">' + nut + '" data-chep>Chép kết quả</button></div>';
    var f = $('form', g), t = $('.lb-thuoc', g), chu = '';
    function cm(m) { return String(Math.round(m) / 10).replace('.', ','); }
    function ve() {
      var T = 260, a = v - T / 2, s = '<svg viewBox="0 0 780 330" aria-hidden="true">'; // 3 đơn vị = 1 mm
      L.forEach(function (l, i) {
        var y = 40 + i * 92, z = C.LO_BAN[l], r = z.dai / z.cung.length; s += '<rect x="0" y="' + y + '" width="780" height="76" fill="' + GIAY + '"/>';
        for (var k = Math.floor(Math.max(0, a) / r); k * r < a + T; k++) { var c = z.cung[k % z.cung.length], x0 = (k * r - a) * 3, w = r * 3; s += '<rect x="' + x0.toFixed(1) + '" y="' + y + '" width="' + w.toFixed(1) + '" height="50" fill="' + (c[1] ? '#d2391f' : MUC) + '" stroke="' + GIAY + '" stroke-width="3"/><text x="' + (x0 + w / 2).toFixed(1) + '" y="' + (y + 33) + '" fill="#fff" text-anchor="middle" font-size="23">' + c[0] + '</text>'; }
        for (var q = Math.ceil(Math.max(0, a) / 10) * 10; q < a + T; q += 10) s += '<path d="M' + ((q - a) * 3).toFixed(1) + ' ' + (y + 76) + 'v-' + (q % 50 ? 12 : 22) + '" stroke="' + MUC + '" stroke-width="' + (q % 50 ? 3 : 5) + '"/>';
        s += '<rect x="1.5" y="' + y + '" width="777" height="76" fill="none" stroke="' + MUC + '" stroke-width="5"/>';
      });
      t.innerHTML = s + '<path d="M390 24V326" stroke="' + VANG + '" stroke-width="7"/><path d="M390 24V326" stroke="' + MUC + '" stroke-width="2.6"/><path d="M372 4h36l-18 26z" fill="' + VANG + '" stroke="' + MUC + '" stroke-width="4"/></svg>'; t.setAttribute('aria-valuenow', v); t.setAttribute('aria-valuetext', cm(v) + ' cm');
      var ds = L.map(function (l) { var k = C.loBan(v, l), z = C.LO_BAN[l], a1 = C.soDep(v, [l], -1), b1 = C.soDep(v, [l], 1); return { z: z, k: k, a: a1, b: b1 }; }), a3 = C.soDep(v, L, -1), b3 = C.soDep(v, L, 1), nay = ds.every(function (x) { return x.k.tot; });
      $('.kq', g).innerHTML = '<p class="kq-lon">' + cm(v) + ' cm</p>' + bang(['Thước', 'Rơi vào khoảng', 'Số đỏ gần nhất'], ds.map(function (x) { return ['<b>' + x.z.ten.replace('Thước ', '') + '</b><br><small>' + x.z.dung + '</small>', moc(x.k.tot ? 1 : -1, (x.k.tot ? 'Đỏ: ' : 'Đen: ') + x.k.cung) + (x.k.nho ? '<br><small>Cung nhỏ ' + x.k.nho + '</small>' : ''), x.k.tot ? 'Giữ ' + cm(v) + ' cm' : [x.a, x.b].filter(Boolean).map(cm).join(' hoặc ') + ' cm']; })) +
        '<p>' + (nay ? 'Số này nằm trong khoảng đỏ của cả ba thước.' : 'Muốn đỏ cả ba thước thì lấy <b>' + [a3, b3].filter(Boolean).map(cm).join('</b> hoặc <b>') + '</b> cm. Phần lớn việc chỉ cần đúng một thước hợp với món đồ.') + '</p>';
      chu = cm(v) + ' cm theo thước Lỗ Ban: ' + ds.map(function (x) { return x.z.ten.replace('Thước ', '') + ' ' + (x.k.tot ? 'đỏ' : 'đen') + ', ' + x.k.cung; }).join('; ') + '.';
    }
    function datV(m, giu) { v = Math.max(20, Math.min(20000, Math.round(m))); if (!giu) f.v.value = v / 10; ve(); }
    f.oninput = function () { var m = parseFloat(f.v.value) * 10; if (m >= 20 && m <= 20000) datV(m, 1); }; f.onsubmit = function (e) { e.preventDefault(); };
    $$('[data-mm]', f).forEach(function (b) { b.onclick = function () { datV(+b.dataset.mm); }; });
    var x0 = null, v0; t.onpointerdown = function (e) { x0 = e.clientX; v0 = v; t.setPointerCapture(e.pointerId); }; t.onpointermove = function (e) { if (x0 !== null) datV(v0 - (e.clientX - x0) * 260 / t.clientWidth); }; t.onpointerup = t.onpointercancel = function () { x0 = null; };
    t.onkeydown = function (e) { var k = { ArrowLeft: -1, ArrowRight: 1, ArrowDown: -1, ArrowUp: 1, PageDown: -50, PageUp: 50 }[e.key]; if (k) { e.preventDefault(); datV(v + k); } };
    $('[data-chep]', g).onclick = function () { chep(this, chu + '\n' + duongLk('lo-ban', { cm: v / 10 })); }; ve();
  }

  /* ---------- 6. Lời gợi ý thần số: để ngẫm, không phán ---------- */
  var SO_Y = { 2: ['Nhạy và khéo nghe', 'Hợp làm cặp, giỏi nhận ra người khác đang nghĩ gì. Nhớ nói cả điều mình muốn.'], 3: ['Nhanh trí, vui miệng', 'Nhiều ý tưởng, thích kể chuyện. Chọn một việc làm cho xong rồi hãy sang việc khác.'], 4: ['Chắc tay, có nề nếp', 'Thích việc rõ ràng, làm đâu gọn đó. Thỉnh thoảng cho mình nghỉ mà không cần lý do.'], 5: ['Ưa tự do, thích thử', 'Học nhanh khi được đi và được làm. Giữ vài thói quen cố định để khỏi chạy lan man.'], 6: ['Lo cho nhà, giàu tưởng tượng', 'Hay chăm người khác trước. Chăm cả mình nữa, việc nhà chia nhau mà làm.'], 7: ['Học từ trải nghiệm', 'Phải tự làm mới tin. Ghi lại điều đã học để khỏi trả học phí hai lần.'], 8: ['Độc lập, thẳng thắn', 'Làm được việc lớn, không thích bị cầm tay. Lời khen nên nói ra thành tiếng.'], 9: ['Có lý tưởng, rộng lòng', 'Thích việc có ích cho nhiều người. Bắt đầu từ việc nhỏ ngay gần mình.'], 10: ['Linh hoạt, dễ gần', 'Vào đám đông nào cũng nhanh quen. Chừa một khoảng yên cho riêng mình.'], 11: ['Trực giác tốt, sống nội tâm', 'Cảm nhận nhanh, hay nghĩ sâu. Kiểm lại cảm nhận bằng số liệu trước khi quyết.'], 22: ['Nghĩ lớn, làm được', 'Vừa mơ xa vừa biết xếp việc. Chia việc lớn thành từng tuần cho đỡ nặng.'] };
  var NAM_Y = { 1: 'Mở việc mới, đặt nền.', 2: 'Chậm lại, tìm người đồng hành.', 3: 'Học thêm, giao lưu nhiều hơn.', 4: 'Dọn dẹp, củng cố việc đang có.', 5: 'Đổi gió, thử cách làm khác.', 6: 'Dành thời gian cho nhà cửa.', 7: 'Nhìn lại, học từ điều chưa trọn.', 8: 'Làm việc cần sức và kỷ luật.', 9: 'Khép việc cũ, chuẩn bị chặng sau.' };
  /* 12 chòm sao vẽ giản lược: các điểm rồi các nối */
  var CHOM = ['14,58 40,44 64,40 86,52|01 12 23', '12,30 34,44 50,54 66,46 90,24 58,68 84,76|01 12 23 34 25 56', '26,16 58,14 30,40 60,40 22,72 38,80 58,78 74,70|02 13 23 24 25 36 37', '50,20 50,46 28,74 74,78|01 12 13', '84,18 66,14 56,30 62,46 82,54 26,52 12,74 34,74|01 12 23 34 35 56 67 74', '14,22 32,34 50,44 68,34 84,20 44,64 28,82 64,66 82,80|01 12 23 34 25 56 57 78', '50,18 24,42 74,40 22,76 78,74|01 02 12 13 24', '14,16 12,34 26,26 40,42 50,58 58,76 76,82 88,68|02 12 23 34 45 56 67', '18,28 36,44 58,36 74,22 62,60 36,68 84,48 48,84|01 12 23 24 45 51 26 47', '12,28 36,36 62,40 88,26 70,66 46,80 26,58|01 12 23 34 45 56 60', '12,44 30,30 46,40 60,28 78,38 64,58 84,78 50,74|01 12 23 34 35 56 57', '14,22 26,14 34,28 20,34 40,56 56,78 72,64 86,48 92,60|01 12 23 30 24 45 56 67 78'];
  function chom(i) { var p = CHOM[i].split('|'), o = p[0].split(' ').map(function (s) { return s.split(',').map(Number); }); return '<svg class="chom" viewBox="0 0 104 96" width="208" height="192" aria-hidden="true"><path fill="' + MUC + '" d="M2 3 52 1 102 3 103 48 101 94 50 95 2 93 1 46z"/><g stroke="#fdfdf9" stroke-width="1.4" stroke-dasharray="4 2.6">' + p[1].split(' ').map(function (n) { var a = o[+n[0]], b = o[+n[1]]; return '<path d="M' + a[0] + ' ' + a[1] + 'L' + b[0] + ' ' + b[1] + '"/>'; }).join('') + '</g>' + o.map(function (z, k) { var r = k % 3 ? 3.4 : 5; return '<path fill="' + VANG + '" d="M' + z[0] + ' ' + (z[1] - r) + 'l' + r * .32 + ' ' + r * .68 + ' ' + r * .68 + ' ' + r * .32 + '-' + r * .68 + ' ' + r * .32 + '-' + r * .32 + ' ' + r * .68 + '-' + r * .32 + '-' + r * .68 + '-' + r * .68 + '-' + r * .32 + ' ' + r * .68 + '-' + r * .32 + 'z"/>'; }).join('') + '</svg>'; }
  var SAO_Y = ['Khởi động nhanh, nói thẳng, ít để bụng.', 'Chậm mà chắc, mê đồ ăn ngon và chỗ ngồi êm.', 'Lắm chuyện để kể, việc gì cũng muốn biết.', 'Thương nhà, nhớ lâu, hay giữ đồ cũ.', 'Ấm áp, thích được khen, bênh bạn hết mình.', 'Kỹ tính, bàn làm việc gọn, danh sách dài.', 'Ưa hòa thuận, cân nhắc lâu mới chọn.', 'Kín tiếng, đã làm là làm tới nơi.', 'Thích đi, thích cười, khó ngồi yên.', 'Bền bỉ, đúng hẹn, khen ít làm nhiều.', 'Nghĩ khác người, quý bạn bè.', 'Mơ mộng, dễ cảm, hay giúp người.'];

  /* ---------- 11. Đếm ngược ---------- */
  function tet(y) { return XN.sangDuong(1, 1, y); }
  function mocLe() {
    var l = [], y; for (y = H.y; y <= H.y + 1; y++) { var a = function (x, m) { return XN.sangDuong(x, m, y); }; l.push(['Tết Dương lịch ' + y, { d: 1, m: 1, y: y }], ['Tết ' + XN.canChiNam(y) + ' ' + y, tet(y)], ['Rằm tháng Giêng ' + y, a(15, 1)], ['Giỗ Tổ Hùng Vương ' + y, a(10, 3)], ['Ngày 30/4/' + y, { d: 30, m: 4, y: y }], ['Tết Đoan Ngọ ' + y, a(5, 5)], ['Quốc khánh 2/9/' + y, { d: 2, m: 9, y: y }], ['Tết Trung Thu ' + y, a(15, 8)], ['Giáng sinh ' + y, { d: 24, m: 12, y: y }]); }
    l.push(['Tết Dương lịch ' + (H.y + 2), { d: 1, m: 1, y: H.y + 2 }]); return l.filter(function (x) { return x[1] && cach(x[1]) > 0; }).sort(function (a, b) { return cach(a[1]) - cach(b[1]); }).slice(0, 10);
  }
  function trong() { try { var A = window.AudioContext || window.webkitAudioContext, c = new A(); [0, .45, .9, 1.15, 1.4, 1.9].forEach(function (t, i) { var o = c.createOscillator(), v = c.createGain(), s = c.currentTime + t; o.frequency.setValueAtTime(i === 5 ? 120 : 150, s); o.frequency.exponentialRampToValueAtTime(48, s + .28); v.gain.setValueAtTime(.9, s); v.gain.exponentialRampToValueAtTime(.001, s + .5); o.connect(v); v.connect(c.destination); o.start(s); o.stop(s + .55); }); setTimeout(function () { c.close(); }, 3500); } catch (e) {} }
  function demNguoc(g) {
    var L = mocLe(), kieu = 'le', dich, ten, hen = 0, con = 600, chay_ = 0, tm; g.classList.add('o', 'cc');
    var qn = docNgay((Q.luc || '').split('-').slice(0, 3).join('-')), qg = (Q.luc || '').split('-').slice(3);
    g.innerHTML = tab([['le', 'Đếm tới ngày'], ['hen', 'Hẹn giờ']], 'le') + '<div class="dn-khung dem"><p class="dem-dau"></p><div class="dem-so" role="timer"></div><p class="mo"></p></div><div class="hang cc-nut">' + nut + '" data-to>Toàn màn hình</button>' + nut + '" data-lk>Chép link đếm ngược</button></div><form class="mau"><label class="rong" data-k="le">Chọn dịp<select name="dip">' + L.map(function (x, i) { return '<option value="' + i + '">' + x[0] + ', ' + ngan(x[1]) + '</option>'; }).join('') + '<option value="x"' + (qn ? ' selected' : '') + '>Ngày của riêng bạn</option></select></label><label class="rong" data-k="le" data-r>Tên dịp<input name="ten" maxlength="40" value="' + sach((Q.ten || 'Ngày cưới').slice(0, 40)) + '"></label><div class="rong" data-k="le" data-r>' + oNgay('n', 'Ngày', qn || C.congNgay(H, 100)) + '</div><label data-k="le" data-r>Giờ<input name="gio" type="time" value="' + (qn && qg.length > 1 ? hai(so(qg[0])) + ':' + hai(so(qg[1])) : '00:00') + '"></label>' +
      '<div class="hang rong" data-k="hen" hidden>' + [3, 5, 10, 15, 25, 45].map(function (p) { return nut + ' gon" data-p="' + p + '">' + p + ' phút</button>'; }).join('') + '</div><label data-k="hen" hidden>Phút<input name="p" type="number" inputmode="numeric" min="0" max="600" value="10"></label><label data-k="hen" hidden>Giây<input name="s" type="number" inputmode="numeric" min="0" max="59" value="0"></label><div class="hang rong" data-k="hen" hidden>' + nut + ' chinh" data-bd>Bắt đầu</button>' + nut + '" data-lai>Đặt lại</button></div></form>';
    var f = $('form', g), kh = $('.dn-khung', g), dau = $('.dem-dau', g), sl = $('.dem-so', g), mo = $('.mo', kh);
    function o(n, t) { return '<span><b>' + n + '</b>' + t + '</span>'; }
    function lay2() { if (f.dip.value === 'x') { var n = lay(f, 'n'), p = f.gio.value.split(':'); if (!n) { dich = null; return; } dich = new Date(n.y, n.m - 1, n.d, +p[0] || 0, +p[1] || 0); ten = f.ten.value.trim() || 'Ngày hẹn'; mo.textContent = du(n) + ', âm lịch ' + tenAm(am(n)); } else { var x = L[+f.dip.value]; dich = new Date(x[1].y, x[1].m - 1, x[1].d); ten = x[0]; mo.textContent = du(x[1]) + ', âm lịch ' + tenAm(am(x[1])); } }
    function nhip() {
      if (!d.body.contains(g)) return clearInterval(tm);
      if (kieu === 'le') { if (!dich) { dau.textContent = 'Ngày này không có thật'; sl.innerHTML = o('–', 'ngày'); return; } var k = Math.floor((dich - Date.now()) / 1000), a = Math.abs(k); dau.textContent = k >= 0 ? 'Còn bao lâu tới ' + ten : ten + ' đã qua'; sl.innerHTML = o(so3(Math.floor(a / 86400)), 'ngày') + o(hai(Math.floor(a / 3600) % 24), 'giờ') + o(hai(Math.floor(a / 60) % 60), 'phút') + o(hai(a % 60), 'giây'); sl.className = 'dem-so'; }
      else { if (chay_) { con = Math.max(0, Math.round((hen - Date.now()) / 1000)); if (!con) { chay_ = 0; $('[data-bd]', f).textContent = 'Bắt đầu'; trong(); } } dau.textContent = con ? 'Trống điểm khi hết giờ' : 'Hết giờ rồi'; mo.textContent = 'Để máy mở và bật tiếng để nghe trống.'; sl.innerHTML = o(hai(Math.floor(con / 60)), 'phút') + o(hai(con % 60), 'giây'); sl.className = 'dem-so hai'; }
    }
    function hien() { $$('[data-k]', f).forEach(function (x) { x.hidden = x.dataset.k !== kieu || ('r' in x.dataset && f.dip.value !== 'x'); }); $('[data-lk]', g).hidden = kieu !== 'le'; if (kieu === 'le') lay2(); nhip(); }
    function datHen() { chay_ = 0; $('[data-bd]', f).textContent = 'Bắt đầu'; con = Math.min(36000, Math.max(0, so(f.p.value) * 60 + so(f.s.value))); nhip(); }
    tabs(g, '', function (v) { kieu = v; hien(); }); f.oninput = function (e) { if (e.target === f.p || e.target === f.s) datHen(); else hien(); }; f.onsubmit = function (e) { e.preventDefault(); };
    $$('[data-p]', f).forEach(function (b) { b.onclick = function () { f.p.value = b.dataset.p; f.s.value = 0; datHen(); }; });
    $('[data-bd]', f).onclick = function () { if (chay_) { chay_ = 0; this.textContent = 'Tiếp tục'; } else { if (!con) datHen(); if (!con) return; hen = Date.now() + con * 1000; chay_ = 1; this.textContent = 'Tạm dừng'; } nhip(); }; $('[data-lai]', f).onclick = datHen;
    var tb = $('[data-to]', g); if (!kh.requestFullscreen) tb.remove(); else tb.onclick = function () { kh.requestFullscreen().catch(function () {}); };
    $('[data-lk]', g).onclick = function () { if (!dich) return; chep(this, TRANG + '?ten=' + encodeURIComponent(ten) + '&luc=' + [dich.getDate(), dich.getMonth() + 1, dich.getFullYear(), dich.getHours(), dich.getMinutes()].join('-')); };
    hien(); tm = setInterval(nhip, 1000);
  }

  /* ---------- 12. Vòng quay ---------- */
  var MAU_Q = [['Hôm nay ăn gì', 'Phở, Bún chả, Cơm tấm, Bánh mì, Bún đậu, Bánh cuốn, Mì trộn, Cơm nhà'], ['Ai rửa bát', 'Bố, Mẹ, Anh Hai, Chị Ba, Em Út'], ['Quà lì xì vui', 'Một cái ôm, Được ngủ nướng, Miễn rửa bát, Kể một chuyện cười, Hát một bài, Được chọn phim, Một ly trà đá, Quay lại lần nữa'], ['Trò chơi Tết', 'Ô ăn quan, Nhảy dây, Kéo co, Đi cà kheo, Nhảy bao bố, Đập niêu'], ['Có hay không', 'Có, Không, Có, Không'], ['Số 1 đến 10', '1, 2, 3, 4, 5, 6, 7, 8, 9, 10']];
  function vongQuay(g) {
    var goc = 0, quay = 0, da = [], ds = []; g.classList.add('o', 'cc'); var ban = Q.ds ? Q.ds.slice(0, 600).split('|').join('\n') : MAU_Q[0][1].split(', ').join('\n');
    g.innerHTML = '<div class="vq"><div class="vq-khung"><svg class="vq-co" viewBox="0 0 60 74" width="60" height="74" aria-hidden="true"><path fill="' + DO_ + '" stroke="' + MUC + '" stroke-width="5" stroke-linejoin="round" d="M6 5l48-1-6 22-18 44-17-43z"/><path fill="none" stroke="' + VANG + '" stroke-width="5" d="M17 14l27-1"/></svg><div class="vq-banh"></div>' + nut + ' chinh vq-nut" data-q>Quay</button></div><div><p class="kq-lon vq-kq" aria-live="polite">Bấm Quay để bắt đầu</p><form class="mau"><label class="rong">Mẫu có sẵn<select name="m">' + MAU_Q.map(function (x, i) { return '<option value="' + i + '">' + x[0] + '</option>'; }).join('') + (Q.ds ? '<option value="" selected>Danh sách bạn nhận được</option>' : '') + '</select></label><label class="rong">Mỗi dòng một tên hoặc một việc, từ 2 đến 40 dòng<textarea name="ds" rows="8" maxlength="1600">' + sach(ban) + '</textarea></label><label class="tich rong"><input type="checkbox" name="bo"> Trúng rồi thì bỏ ra khỏi vòng</label></form><div class="hang">' + nut + '" data-tron>Xáo thứ tự</button>' + nut + '" data-lk>Chép link vòng quay</button></div><p class="mo vq-da"></p></div></div>';
    var f = $('form', g), b = $('.vq-banh', g), kq = $('.vq-kq', g), M = ['#d2391f', '#f3b61f', '#2f8f6b', '#fdfdf9', '#33558b'];
    function doc() { return f.ds.value.split('\n').map(function (x) { return x.trim().slice(0, 40); }).filter(Boolean).slice(0, 40); }
    function mau(i, n) { var k = i % 5; if (i === n - 1 && n > 1 && (k === 0 || M[k] === M[(i - 1) % 5])) k = 2; return M[k]; }
    function ve() {
      ds = doc(); var n = ds.length, s = '<svg viewBox="-210 -210 420 420" role="img" aria-label="Vòng quay ' + n + ' ô"><path fill="' + MUC + '" d="M0-208C116-206 207-118 206 2S114 208-2 207-208 112-207-3-114-209 0-208z"/>';
      for (var i = 0; i < n; i++) { var a = i / n * 2 * Math.PI - Math.PI / 2, e = (i + 1) / n * 2 * Math.PI - Math.PI / 2, r = 188, c = mau(i, n), t = (a + e) / 2 * 180 / Math.PI, chu = ds[i].length > 16 ? ds[i].slice(0, 15) + '…' : ds[i], co = Math.min(23, 340 / n + 4, 250 / Math.max(6, chu.length) + 5); s += (n === 1 ? '<circle r="188" fill="' + c + '"/>' : '<path stroke="' + MUC + '" stroke-width="5" stroke-linejoin="round" fill="' + c + '" d="M0 0L' + (r * Math.cos(a)).toFixed(1) + ' ' + (r * Math.sin(a)).toFixed(1) + 'A' + r + ' ' + r + ' 0 ' + (n < 2 ? 1 : 0) + ' 1 ' + (r * Math.cos(e)).toFixed(1) + ' ' + (r * Math.sin(e)).toFixed(1) + 'z"/>') + '<text transform="rotate(' + t.toFixed(2) + ')" x="178" y="' + (co * .34).toFixed(1) + '" text-anchor="end" font-size="' + co.toFixed(1) + '" fill="' + (c === '#f3b61f' || c === '#fdfdf9' ? MUC : '#fff') + '">' + sach(chu) + '</text>'; }
      b.innerHTML = s + '<circle r="46" fill="' + GIAY + '" stroke="' + MUC + '" stroke-width="7"/></svg>'; $('[data-q]', g).disabled = n < 2; if (n < 2) kq.textContent = 'Cần ít nhất hai dòng để quay';
    }
    function ngau(n) { var u; if (window.crypto && crypto.getRandomValues) { var a = new Uint32Array(1), m = Math.floor(4294967296 / n) * n; do { crypto.getRandomValues(a); u = a[0]; } while (u >= m); return u % n; } return Math.floor(Math.random() * n); }
    $('[data-q]', g).onclick = function () {
      if (quay) return; ds = doc(); var n = ds.length; if (n < 2) return; quay = 1; this.disabled = true; kq.textContent = 'Đang quay…'; var i = ngau(n), lech = (.18 + ngau(640) / 1000) * 360 / n, dich = 360 - (i * 360 / n + lech), it = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches, z = this;
      goc += 360 * (it ? 0 : 6) + ((dich - goc % 360) + 360) % 360; b.style.transition = it ? 'none' : 'transform 4.6s cubic-bezier(.12,.72,.12,1)'; b.style.transform = 'rotate(' + goc + 'deg)';
      setTimeout(function () { quay = 0; z.disabled = false; kq.textContent = ds[i]; da.unshift(ds[i]); $('.vq-da', g).textContent = 'Đã quay: ' + da.slice(0, 12).join(', '); if (f.bo.checked && n > 2) { var k = doc(); k.splice(i, 1); f.ds.value = k.join('\n'); setTimeout(function () { if (quay) return; b.style.transition = 'none'; goc = 0; b.style.transform = 'none'; ve(); }, 1500); } }, it ? 60 : 4700);
    };
    f.oninput = function (e) { if (quay) return; if (e.target === f.m && f.m.value !== '') f.ds.value = MAU_Q[+f.m.value][1].split(', ').join('\n'); if (e.target !== f.bo) { kq.textContent = 'Bấm Quay để bắt đầu'; ve(); } }; f.onsubmit = function (e) { e.preventDefault(); };
    $('[data-tron]', g).onclick = function () { if (quay) return; var a = doc(); for (var i = a.length - 1; i > 0; i--) { var j = ngau(i + 1), t = a[i]; a[i] = a[j]; a[j] = t; } f.ds.value = a.join('\n'); ve(); };
    $('[data-lk]', g).onclick = function () { chep(this, TRANG + '?ds=' + encodeURIComponent(doc().join('|'))); }; ve();
  }

  var DO_CUNG = { mam: [['12 chén chè nhỏ, 1 tô chè lớn', 1], ['12 đĩa xôi nhỏ, 1 đĩa xôi lớn', 1], ['Gà luộc hoặc thịt luộc', 0], ['Hoa tươi, trầu cau', 1], ['Ngũ quả', 1], ['Hương, đèn, trà, nước', 1], ['Chén đũa thìa cho bé', 0]], nam: [['12 chén chè nhỏ, 1 tô chè lớn', 1], ['Xôi, gà hoặc thịt luộc', 1], ['Bánh sinh nhật', 0], ['Hoa tươi, trái cây', 1], ['Hương, đèn, trà, nước', 1], ['Khay đồ bốc: bút, sách, thước, gương, lược, bóng', 0]] };
  Object.assign(KHOI, {
    'xin-chu': xinChu, 'lo-ban': loBan, 'dem-nguoc': demNguoc, 'vong-quay': vongQuay,
    'nam-sinh': function (g) {
      var L = docLk('nam-sinh'); dung(g, oNgay('n', 'Ngày sinh dương lịch', L.sinh || { d: 15, m: 6, y: L.nam || C.NAM_SINH }), function (f, kq) {
        var n = lay(f, 'n'); if (!n || cach(n) > 0) { kq.innerHTML = n ? '<p class="loi-nhap">Ngày sinh nằm sau hôm nay. Bạn xem lại năm.</p>' : SAI; return ''; }
        var t = C.tuoi(n, H), m = MAU_MENH[t.menh.hanh], c = C.cungSao(n.d, n.m, n.y);
        kq.innerHTML = '<div class="co-tranh">' + anhCon(t.am.y, 132) + '<div><p class="kq-lon">Tuổi ' + t.canChi + '</p><p>' + t.tuoi + ' tuổi dương, <b>' + t.mu + ' tuổi mụ</b>. Mệnh ' + t.menh.hanh + ', nạp âm ' + t.menh.ten + '.</p></div></div>' + (t.lechNam ? '<p class="ghi-chu">Bạn sinh trước Tết ' + n.y + ' nên tính theo năm âm lịch ' + t.am.y + '. Nhiều bảng tra chỉ hỏi năm dương và báo nhầm thành ' + XN.canChiNam(n.y) + '.</p>' : '') +
          hang([['Ngày sinh', du(n)], ['Âm lịch', tenAm(t.am) + ' năm ' + t.canChi], ['Màu cùng hành', oMau(m[0])], ['Màu tương sinh', oMau(m[1])], ['Sinh nhật tới', t.con ? du(t.sinhNhat) + ', còn ' + t.con + ' ngày' : 'Hôm nay. Chúc mừng bạn!'], ['Sinh nhật âm lịch', t.sinhNhatAm ? du(t.sinhNhatAm) : ''], ['Cung hoàng đạo', '<a href="/p/cung-hoang-dao.html' + C.vietLk('cung-sao', { sinh: n }) + '">' + c.ten + (c.giap ? ' hoặc ' + c.giap.ten : '') + '</a>']]);
        return 'Sinh ' + ngan(n) + ': tuổi ' + t.canChi + ', mệnh ' + t.menh.hanh + ' (' + t.menh.ten + '), ' + t.tuoi + ' tuổi dương, ' + t.mu + ' tuổi mụ.';
      }, '', function (f) { return C.vietLk('nam-sinh', { sinh: lay(f, 'n') }); });
    },
    'dem-ngay': function (g) {
      var L = docLk('dem-ngay'), kieu = L.kieu || 'k', r, KT = [['ngay', 'ngày'], ['tuan', 'tuần'], ['thang', 'tháng'], ['lam', 'ngày làm việc']];
      r = dung(g, '<div class="rong">' + tab([['k', 'Khoảng cách'], ['c', 'Cộng, trừ'], ['t', 'Tuần thứ mấy']], kieu) + '</div>' + oNgay('a', 'Từ ngày', L.tu || H) + oNgay('b', 'Đến ngày', L.den || tet(H.y + (cach(tet(H.y)) > 0 ? 0 : 1))) + '<label class="kc">Thêm hay lùi<select name="dau"><option value="1">Cộng thêm</option><option value="-1"' + (L.them < 0 ? ' selected' : '') + '>Lùi lại</option></select></label><label class="kc">Số lượng<input name="n" type="number" inputmode="numeric" min="0" max="36500" value="' + (L.them === undefined ? 100 : Math.abs(L.them)) + '"></label><label class="kc">Tính theo<select name="dv">' + chon(KT, L.theo || 'ngay') + '</select></label>', function (f, kq) {
        var bs = f.bd.closest('fieldset'); bs.hidden = kieu !== 'k'; $$('.kc', f).forEach(function (o) { o.hidden = kieu !== 'c'; }); $('legend', f).textContent = kieu === 'k' ? 'Từ ngày' : kieu === 'c' ? 'Bắt đầu từ ngày' : 'Ngày cần xem';
        var a = lay(f, 'a'), b = lay(f, 'b'); if (!a || (kieu === 'k' && !b)) { kq.innerHTML = SAI; return ''; }
        if (kieu === 'k') {
          var k = C.khoang(a, b), ymd = [[k.y, 'năm'], [k.m, 'tháng'], [k.d, 'ngày']].filter(function (x) { return x[0]; }).map(function (x) { return x.join(' '); }).join(' ') || '0 ngày';
          kq.innerHTML = '<p class="kq-lon">' + so3(k.ngay) + ' ngày</p>' + (k.dao ? '<p>Ngày sau đứng trước ngày đầu, trang đếm ngược lại giúp bạn.</p>' : '') + hang([['Từ', du(a) + ', âm lịch ' + tenAm(am(a))], ['Đến', du(b) + ', âm lịch ' + tenAm(am(b))], ['Tính cả hai đầu', so3(k.ngay + 1) + ' ngày'], ['Theo tuần', so3(k.tuan) + ' tuần' + (k.le7 ? ' và ' + k.le7 + ' ngày' : '')], ['Theo tháng', ymd], k.lam !== null && ['Ngày làm việc', '<b>' + so3(k.lam) + '</b> ngày, đã trừ ' + so3(k.cuoi) + ' ngày cuối tuần và ' + k.le + ' ngày lễ'], ['Tính ra giờ', so3(k.ngay * 24) + ' giờ']]);
          return 'Từ ' + ngan(a) + ' đến ' + ngan(b) + ' là ' + so3(k.ngay) + ' ngày (' + ymd + ')' + (k.lam !== null ? ', trong đó ' + so3(k.lam) + ' ngày làm việc' : '') + '.';
        }
        if (kieu === 'c') {
          var s = Math.min(36500, Math.max(0, so(f.n.value))) * +f.dau.value, v = f.dv.value; if (v === 'lam') s = Math.max(-5000, Math.min(5000, s)); if (v === 'thang') s = Math.max(-1200, Math.min(1200, s));
          var z = v === 'ngay' ? C.congNgay(a, s) : v === 'tuan' ? C.congNgay(a, s * 7) : v === 'thang' ? C.congThang(a, s) : C.congLam(a, s), q = XN.ngay(z.d, z.m, z.y), dv = KT.filter(function (x) { return x[0] === v; })[0][1];
          kq.innerHTML = '<p class="kq-lon">' + du(z) + '</p>' + hang([['Phép tính', ngan(a) + (s < 0 ? ' lùi ' : ' thêm ') + Math.abs(s) + ' ' + dv], ['Âm lịch', tenAm(am(z)) + ', ngày ' + q.canChi.ngay], ['Cách hôm nay', noi(cach(z))], ['Xem ngày này', '<a href="' + lk(z) + '">Giờ tốt và việc hợp</a>']]);
          return ngan(a) + (s < 0 ? ' lùi ' : ' thêm ') + Math.abs(s) + ' ' + dv + ' là ' + du(z) + ', âm lịch ' + tenAm(am(z)) + '.';
        }
        var w = C.tuanISO(a), nn = XN.hopLe(29, 2, a.y) ? 366 : 365, dt = C.congNgay(a, -((XN.jd(a.d, a.m, a.y)) % 7));
        kq.innerHTML = '<p class="kq-lon">Tuần ' + w.tuan + ' năm ' + w.nam + '</p>' + hang([['Ngày', du(a)], ['Tuần này', ngan(dt) + ' đến ' + ngan(C.congNgay(dt, 6))], ['Ngày thứ', w.thuMay + ' trong năm ' + a.y], ['Còn lại', nn - w.thuMay + ' ngày là hết năm'], ['Âm lịch', tenAm(am(a))]]);
        return du(a) + ' thuộc tuần ' + w.tuan + ' năm ' + w.nam + ', là ngày thứ ' + w.thuMay + ' trong năm.';
      }, '', function (f) { return C.vietLk('dem-ngay', { kieu: kieu, tu: lay(f, 'a'), den: kieu === 'k' ? lay(f, 'b') : null, them: kieu === 'c' ? so(f.n.value) * +f.dau.value : null, theo: kieu === 'c' ? f.dv.value : null }); });
      tabs(g, '', function (v) { kieu = v; r.lam(); });
    },
    'hop-tuoi': function (g) {
      var MD = [['cuoi', 'Vợ chồng, đang tìm hiểu'], ['lam', 'Làm ăn chung'], ['con', 'Chọn năm sinh con']], L = C.docLinkTuoi(Q);
      dung(g, '<label class="rong">Xem cho việc gì<select name="v">' + chon(MD, L.viec || 'cuoi') + '</select></label><fieldset class="nguoi rong"><legend>Người thứ nhất</legend><label>Năm sinh âm lịch<input name="a" type="number" inputmode="numeric" min="1930" max="2030" value="' + (L.sinh1 || C.NAM_SINH) + '"></label>' + gioi('ga', L.nu1 ? '1' : '') + '</fieldset><fieldset class="nguoi rong"><legend>Người thứ hai</legend><label>Năm sinh âm lịch<input name="b" type="number" inputmode="numeric" min="1930" max="2030" value="' + (L.sinh2 || C.NAM_SINH) + '"></label>' + gioi('gb', L.nu2 === false ? '' : '1') + '</fieldset>', function (f, kq) {
        var v = f.v.value, a = so(f.a.value), b = so(f.b.value), lg = $$('legend', f); lg[0].textContent = v === 'con' ? 'Bố' : 'Người thứ nhất'; lg[1].textContent = v === 'con' ? 'Mẹ' : 'Người thứ hai'; [f.ga, f.gb].forEach(function (s) { s.parentNode.hidden = v !== 'cuoi'; });
        if (a < 1930 || a > 2030 || b < 1930 || b > 2030) { kq.innerHTML = '<p class="loi-nhap">Năm sinh nhận từ 1930 đến 2030. Bạn xem lại hai ô ở trên.</p>'; return ''; }
        var dau = '<div class="hai-con"><figure>' + anhCon(a, 128) + '<figcaption><b>' + XN.canChiNam(a) + '</b>' + a + ', mệnh ' + XN.menhNam(a).hanh + '</figcaption></figure><figure>' + anhCon(b, 128) + '<figcaption><b>' + XN.canChiNam(b) + '</b>' + b + ', mệnh ' + XN.menhNam(b).hanh + '</figcaption></figure></div>';
        if (v === 'con') {
          var l = C.namSinhCon(a, b, am(H).y, am(H).y + 7), cao = Math.max.apply(null, l.map(function (x) { return x.diem; })), ng = function (x) { return x.muc.map(function (z) { return moc(z.kq, z.muc === 'Mệnh' ? z.ten.replace('Tương ', '') : z.ten); }).join(' '); };
          kq.innerHTML = dau + '<h3>So tuổi con với bố và mẹ, 8 năm tới</h3>' + bang(['Năm sinh con', 'Với bố', 'Với mẹ'], l.map(function (x) { var r = ['<b>' + x.nam + '</b><br>' + XN.canChiNam(x.nam) + '<br><small>mệnh ' + XN.menhNam(x.nam).hanh + '</small>', ng(x.bo), ng(x.me)]; r.lop = x.diem === cao ? 'noi' : ''; return r; })) + '<p>Ba nhãn lần lượt là thiên can, địa chi và mệnh. Hàng nền vàng có nhiều mục thuận nhất. Sức khỏe của mẹ và việc nhà sẵn sàng vẫn nên đứng trước bảng này.</p>';
          return 'Bố ' + a + ', mẹ ' + b + ': năm sinh con có nhiều mục thuận nhất trong 8 năm tới là ' + l.filter(function (x) { return x.diem === cao; }).map(function (x) { return x.nam + ' ' + XN.canChiNam(x.nam); }).join(', ') + '.';
        }
        var h = C.hopTuoi({ nam: a, nu: !!f.ga.value }, { nam: b, nu: !!f.gb.value }, v === 'cuoi'), n = h.muc.length;
        kq.innerHTML = dau + '<p class="kq-lon">' + h.thuan + ' trên ' + n + ' mục thuận</p><ul class="so-tuoi">' + h.muc.map(function (x) { return '<li><b>' + x.muc + '</b>' + moc(x.kq, x.ten) + '<span>' + x.ly + '</span></li>'; }).join('') + '</ul><p>' + (h.luuY === 0 ? 'Không có mục nào bị xếp vào nhóm nên lưu ý.' : h.luuY >= 3 ? 'Sách xếp cặp này vào nhóm nhiều chỗ lệch. Đó là quy ước can chi, chẳng nói được hai người đối xử với nhau ra sao.' : 'Có ' + h.luuY + ' mục nên lưu ý. Cặp nào cũng có chỗ thuận, chỗ lệch.') + '</p>';
        return a + ' ' + XN.canChiNam(a) + ' và ' + b + ' ' + XN.canChiNam(b) + ': ' + h.thuan + '/' + n + ' mục thuận. ' + h.muc.map(function (x) { return x.muc + ': ' + x.ten; }).join('; ') + '.';
      }, '', function (f) { return C.linkTuoi({ viec: f.v.value, sinh1: so(f.a.value), sinh2: so(f.b.value), nu1: !!f.ga.value, nu2: !!f.gb.value }); });
    },
    'hop-ngay': function (g) {
      var L = C.docLinkNgay(Q), kieu = L.kieu, r, mac = L.thang || (H.d > 22 ? (H.m === 12 ? { m: 1, y: H.y + 1 } : { m: H.m + 1, y: H.y }) : H), th = [], i; for (i = 1; i <= 12; i++) th.push([i, 'Tháng ' + i]);
      function lyDo(h) {
        return (h.xung ? 'Ngày xung tuổi bạn. ' : '') + noiMenh(h) + '. ' + { 'Ngày tốt': 'Bản thân là ngày tốt', 'Tốt vừa': 'Bản thân là ngày tốt vừa', 'Bình thường': 'Bản thân là ngày bình thường', 'Nên tránh việc lớn': 'Bản thân là ngày nên tránh việc lớn' }[h.dg.ten] + '.';
      }
      function nhan(h) { return moc(h.m < 2 ? 1 : h.m < 4 ? 0 : -1, h.muc); }
      function the(x) {
        var n = x.n, h = x.h; return '<li class="nt ' + (h.m === 0 ? 'nen' : 'duoc') + '"><a href="' + lk(n) + '"><span class="nt-so">' + (h.m === 0 ? anhCon(n.chi + 4, 96) : '') + '<b>' + n.d + '</b><small>Th' + n.m + '</small></span><span class="nt-chu"><b>' + n.thu + ', ' + ngan(n) + '</b><span>' + nhan(h) + '</span><span>Âm lịch ' + n.al.d + '/' + n.al.m + ', ngày ' + n.canChi.ngay + ' (' + n.napAm + ')</span><span>' + lyDo(h) + '</span>' + (h.m < 4 && h.dg.hop.length ? '<span>Nên làm: ' + h.dg.hop.map(function (t) { return t.charAt(0).toLowerCase() + t.slice(1); }).join('; ') + '</span>' : '') + (h.m < 4 && h.dg.ky.length ? '<span>Không nên: ' + h.dg.ky.map(function (t) { return t.charAt(0).toLowerCase() + t.slice(1); }).join('; ') + '</span>' : '') + (h.m < 4 ? '<span>Giờ tốt: ' + n.gioHD.map(function (z) { return z.chi + ' (' + z.gio.replace('-', '–') + 'h)'; }).join(', ') + '</span>' : '') + '</span></a></li>';
      }
      function ds(l) { return '<ol class="ds">' + l.map(the).join('') + '</ol>'; }
      function gap(l, t, mo) { return l.length ? '<details' + (mo ? ' open' : '') + '><summary>' + l.length + ' ' + t + '</summary>' + ds(l) + '</details>' : ''; }
      r = dung(g, '<div class="rong">' + tab([['thang', 'Cả tháng'], ['ngay', 'Một ngày']], kieu) + '</div><label class="rong">Năm sinh âm lịch<input name="s" type="number" inputmode="numeric" min="1920" max="2030" value="' + (L.sinh || C.NAM_SINH) + '"></label><label data-k="thang">Tháng dương lịch<select name="m">' + chon(th, mac.m) + '</select></label><label data-k="thang">Năm<input name="y" type="number" inputmode="numeric" min="1900" max="2100" value="' + mac.y + '"></label><div class="rong" data-k="ngay" hidden>' + oNgay('n', 'Ngày dương lịch cần xem', L.ngay || H) + '</div>', function (f, kq) {
        $$('[data-k]', f).forEach(function (x) { x.hidden = x.dataset.k !== kieu; });
        var s = so(f.s.value), y = so(f.y.value), m = +f.m.value; if (s < 1920 || s > 2030) { kq.innerHTML = '<p class="loi-nhap">Năm sinh nhận từ 1920 đến 2030. Bạn xem lại ô năm sinh.</p>'; return ''; }
        var me = XN.menhNam(s), ai = 'Sinh ' + s + ' ' + XN.canChiNam(s) + ', mệnh ' + me.hanh, dau = '<div class="hn-ai">' + anhCon(s, 96) + '<p><b>' + s + ' ' + XN.canChiNam(s) + '</b>Mệnh ' + me.hanh + ' (' + me.ten + ')</p></div>';
        if (kieu === 'ngay') {
          var o = lay(f, 'n'); if (!o) { kq.innerHTML = SAI; return ''; } var n = XN.ngay(o.d, o.m, o.y), h = XN.hopNguoi(n, s);
          kq.innerHTML = dau + '<p class="kq-lon">' + (h.m === 6 ? 'Rất nên tránh' : h.m === 5 ? 'Nên tránh' : h.muc) + '</p>' + ds([{ n: n, h: h }]); return ai + ': ngày ' + ngan(n) + ' (' + n.canChi.ngay + ', ' + n.napAm + ') xếp mức ' + h.muc.toLowerCase() + '. ' + lyDo(h);
        }
        if (y < 1900 || y > 2100) { kq.innerHTML = '<p class="loi-nhap">Năm cần xem nhận từ 1900 đến 2100. Bạn xem lại ô năm.</p>'; return ''; }
        var nay = y === H.y && m === H.m, l = XN.thang(m, y).filter(function (n) { return !nay || n.d >= H.d; }).map(function (n) { return { n: n, h: XN.hopNguoi(n, s) }; }).sort(function (a, b) { return a.h.bac - b.h.bac || a.n.d - b.n.d; });
        function loc(a, b) { return l.filter(function (x) { return x.h.m >= a && x.h.m <= b; }); }
        var rat = loc(0, 0), hop = loc(1, 1), dung_ = loc(2, 3), kem = loc(4, 4), tranh = loc(5, 6), t = 'tháng ' + m + '/' + y, ngay_ = function (a) { return a.map(function (x) { return x.n.d; }).join(', '); };
        kq.innerHTML = dau + '<p>' + hoa(t) + ' có <b>' + rat.length + ' ngày rất hợp</b> và ' + hop.length + ' ngày hợp với bạn' + (nay ? ', tính từ hôm nay' : '') + '. Đã biết mình làm việc gì thì <a href="/p/xem-ngay-tot.html?sinh=' + s + '">chọn ngày theo việc</a>.</p>' +
          (rat.length ? '<h3>Rất hợp</h3>' + ds(rat) : '<p class="loi">' + hoa(t) + ' không có ngày rất hợp. Bạn xem các ngày bên dưới, hoặc đổi sang tháng khác.</p>') + (hop.length ? '<h3>Hợp</h3>' + ds(hop) : '') +
          gap(dung_, 'ngày dùng được hoặc cần cân nhắc', !rat.length && !hop.length) + gap(kem, 'ngày không hợp') + gap(tranh, 'ngày nên tránh, xấu nhất ở cuối');
        return ai + ', ' + t + '. ' + (rat.length ? 'Ngày rất hợp: ' + ngay_(rat) + '. ' : 'Không có ngày rất hợp. ') + (hop.length ? 'Ngày hợp: ' + ngay_(hop) + '.' : '');
      }, '', function (f) { return C.linkNgay({ kieu: kieu, sinh: so(f.s.value), thang: { m: +f.m.value, y: so(f.y.value) }, ngay: lay(f, 'n') }); });
      tabs(g, 'k', function (v) { kieu = v; r.lam(); });
    },
    'than-so': function (g) {
      var L = docLk('than-so'); dung(g, oNgay('n', 'Ngày sinh dương lịch', L.sinh || { d: 15, m: 6, y: C.NAM_SINH }) + '<label class="rong">Xem năm cá nhân của năm<input name="nam" type="number" inputmode="numeric" min="1950" max="2100" value="' + (L.nam || (H.m === 12 ? H.y + 1 : H.y)) + '"></label>', function (f, kq) {
        var n = lay(f, 'n'), nam = so(f.nam.value); if (!n) { kq.innerHTML = SAI; return ''; } if (nam < 1900 || nam > 2100) nam = H.y; var t = C.thanSo(n.d, n.m, n.y), c = C.namCaNhan(n.d, n.m, nam), y = SO_Y[t.so];
        kq.innerHTML = '<div class="ts"><div class="ts-so"><small>Số chủ đạo</small><b>' + t.ten + '</b></div><div><p class="kq-lon">' + y[0] + '</p><p>' + y[1] + '</p></div></div><ol class="ts-buoc">' + t.buoc.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol><h3>Biểu đồ ngày sinh</h3><div class="ts-bd">' + [3, 6, 9, 2, 5, 8, 1, 4, 7].map(function (i) { return '<span' + (t.dem[i] ? ' class="co"' : '') + '>' + (t.dem[i] ? new Array(t.dem[i] + 1).join(i) : i) + '</span>'; }).join('') + '</div><p>' + (t.truc.length ? 'Đủ ba số: ' + t.truc.map(function (x) { return x[1].toLowerCase() + ' (' + x[0].join('-') + ')'; }).join(', ') + '.' : 'Không có trục nào đủ ba số, rất nhiều người như vậy.') + (t.trong.length ? ' Trống cả ba số: ' + t.trong.map(function (x) { return x[1].toLowerCase(); }).join(', ') + '.' : '') + '</p>' + hang([['Năm cá nhân ' + nam, '<b>Số ' + c.so + '.</b> ' + NAM_Y[c.so]], ['Cách cộng', c.buoc.join(', rồi ')]]);
        return 'Sinh ' + ngan(n) + ': số chủ đạo ' + t.ten + ' (' + t.buoc.join(' → ') + '), ' + y[0].toLowerCase() + '. Năm cá nhân ' + nam + ': số ' + c.so + '.';
      }, '', function (f) { return C.vietLk('than-so', { sinh: lay(f, 'n'), nam: so(f.nam.value) }); });
    },
    'sim-so': function (g) {
      /* Trong 100 số di động có bao nhiêu số đạt từ n quẻ tốt trở lên, đếm đủ 500 triệu số đầu 03, 05, 07, 08, 09 */
      var TREN = [100, 98.38, 89.17, 66.94, 37.38, 14.04, 3.12, 0.31], L = docLk('sim-so'), kieu = L.xe && !L.so ? 'xe' : 'sim', r;
      function que(q, dong) { for (var v = '', i = 0; i < 6; i++) { var y = 58 - i * 11 - (i > 2 ? 3 : 0), m = dong === i + 1 ? '#d2391f' : MUC; v += q.hao[i] === '1' ? '<path fill="' + m + '" d="M2 ' + y + 'l54-1 1 7-54 1z"/>' : '<path fill="' + m + '" d="M2 ' + y + 'h22l1 7H2zM34 ' + y + 'l22-1 1 7-22 1z"/>'; } return '<svg class="que" viewBox="0 0 59 68" aria-hidden="true">' + v + '</svg>'; }
      function o(q, nhan, dong) { return '<li>' + que(q, dong) + '<div><small>' + nhan + '</small><b>' + q.ten + '</b>' + moc(q.tot ? 1 : -1, q.tot ? 'Tốt' : 'Xấu') + '<p>' + q.y + '</p></div></li>'; }
      function sd(s) { return s.slice(0, 4) + ' ' + s.slice(4, 7) + ' ' + s.slice(7); }
      function dau(x, ten, y) { return '<div class="ts"><div class="ts-so"><small>Quẻ tốt</small><b>' + x.tot + '/' + x.het + '</b></div><div><p class="kq-lon">' + ten + '</p><p>' + (x.tot === x.het ? 'Tất cả các quẻ đều thuộc nhóm tốt.' : 'Có ' + (x.het - x.tot) + ' quẻ sách xếp vào nhóm xấu.') + (y || '') + '</p></div></div>'; }
      function hai(x) { return '<h3>Quẻ chủ và quẻ biến</h3><ul class="ds-que">' + o(x.chu, 'Quẻ chủ, nói về hiện tại', x.dong) + o(x.bien, 'Quẻ biến, nói về sau này') + '</ul><p class="ghi-chu">Vạch đỏ là hào động, tức vạch đổi từ liền sang đứt hoặc ngược lại để ra quẻ biến.</p>'; }
      function cachTinh(a) { return '<details><summary>Xem từng bước tính</summary><ol class="ts-buoc">' + a.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol></details>'; }
      function du8(n) { return n + ' chia 8 dư ' + n % 8; }
      function quai(a, x, b, y, t, dong) { return [a + ', ' + du8(x) + ', ra quái trên', b + ', ' + du8(y) + ', ra quái dưới', 'Tổng ' + t + ' chia 6 dư ' + t % 6 + ', hào động là hào ' + dong + ' tính từ dưới lên']; }
      function so1(f, kq, xe) {
        var v = (xe ? f.xe : f.sim).value, x = C.xemSo(v, xe), n = v.replace(/\D/g, '').length;
        if (!x) { kq.innerHTML = n < (xe ? 4 : 9) ? '<p class="mo">' + (xe ? 'Gõ 4 hoặc 5 chữ số cuối trên biển, bỏ phần mã tỉnh và chữ cái.' : 'Gõ đủ số điện thoại, kết quả hiện ngay ở đây.') + '</p>' : '<p class="loi-nhap">' + (xe ? 'Biển số chỉ nhận 4 hoặc 5 chữ số.' : 'Số điện thoại có 10 chữ số, số bàn có 11. Bạn đếm lại giúp mình.') + '</p>'; return ''; }
        var ten = xe ? (x.so.length === 5 ? x.so.slice(0, 3) + '.' + x.so.slice(3) : x.so) : sd(x.so), p = TREN[x.tot];
        kq.innerHTML = dau(x, ten, xe || x.so.length > 10 ? '' : x.tot === 7 ? ' Cứ khoảng 325 số di động mới có một số như vậy.' : x.tot ? ' Cứ 100 số di động thì khoảng ' + Math.round(p) + ' số đạt từ ' + x.tot + ' quẻ tốt trở lên.' : '') + '<h3>' + (xe ? 'Hai' : 'Năm') + ' cặp số</h3><ul class="ds-que">' + x.cap.map(function (q) { return o(q, 'Cặp ' + q.so); }).join('') + '</ul>' + hai(x) +
          cachTinh(['Lấy ' + (xe ? 'bốn' : 'mười') + ' số cuối, chia từng cặp. Số trước là quái trên, số sau là quái dưới'].concat(quai('Cụm ' + x.truoc + ' cộng lại được ' + x.tongTruoc, x.tongTruoc, 'Cụm ' + x.sau + ' cộng lại được ' + x.tongSau, x.tongSau, x.tong, x.dong)));
        return (xe ? 'Biển số ' : 'Số ') + ten + ': ' + x.tot + '/' + x.het + ' quẻ tốt. Quẻ chủ ' + x.chu.ten + ', quẻ biến ' + x.bien.ten + '.';
      }
      function nhieu(f, kq) {
        var co = {}, sai = 0, a = [], ds = f.ds.value.split(/[\n,;\t]+/).filter(function (x) { return x.trim(); }); if (!ds.length) { kq.innerHTML = '<p class="mo">Dán danh sách số vào ô trên, mỗi dòng một số.</p>'; return ''; }
        ds.slice(0, 1000).forEach(function (t) { var x = C.xemSo(t); if (!x) sai++; else if (!co[x.so]) { co[x.so] = 1; a.push(x); } }); a.sort(function (x, y) { return y.tot - x.tot; }); var du = a.filter(function (x) { return x.tot === x.het; }), ra = f.dep.checked ? du : a;
        kq.innerHTML = '<p>Đã xem ' + a.length + ' số' + (sai ? ', bỏ qua ' + sai + ' dòng không phải số điện thoại' : '') + (ds.length > 1000 ? ', chỉ lấy 1.000 dòng đầu' : '') + '. Có <b>' + du.length + ' số</b> đủ 7 quẻ tốt.</p>' + (ra.length ? bang(['Số', 'Quẻ tốt', 'Quẻ chủ', ''], ra.map(function (x) { var h = ['<b class="so-dt">' + sd(x.so) + '</b>', moc(x.tot === 7 ? 1 : 0, x.tot + '/7'), x.chu.ten, nut + ' gon" data-xem="' + x.so + '">Xem</button>']; if (x.tot === 7) h.lop = 'noi'; return h; })) : '<p class="ghi-chu">Chưa có số nào đủ 7 quẻ tốt. Cứ khoảng 325 số di động mới có một số như vậy. Bạn bỏ dấu tích để xem các số còn lại.</p>');
        return ra.slice(0, 50).map(function (x) { return sd(x.so) + ': ' + x.tot + '/7'; }).join('\n');
      }
      function ten(a, b, na, nb, kq) {
        var x = C.xemTen(a, b); if (!x) { kq.innerHTML = '<p class="mo">Bạn điền cả hai ô nhé.</p>'; return ''; } var t = sach(a.trim() + ' ' + b.trim());
        kq.innerHTML = dau(x, t) + hai(x) + cachTinh(quai(na + ' có ' + x.a + ' chữ cái', x.a, nb + ' có ' + x.b + ' chữ cái', x.b, x.tong, x.dong)); return a.trim() + ' ' + b.trim() + ': quẻ chủ ' + x.chu.ten + ', quẻ biến ' + x.bien.ten + '.';
      }
      r = dung(g, '<div class="rong">' + tab([['sim', 'Số điện thoại'], ['ds', 'Lọc nhiều số'], ['xe', 'Biển số xe'], ['cty', 'Tên công ty'], ['ten', 'Họ tên']], kieu) + '</div><label class="rong" data-k="sim">Số điện thoại<input class="so-to" name="sim" type="tel" inputmode="tel" maxlength="20" autocomplete="off" value="' + (L.so ? sd(L.so) : '0912 345 678') + '"></label>' +
        '<label class="rong" data-k="ds" hidden>Danh sách số, mỗi dòng một số<textarea name="ds" rows="6" inputmode="tel" placeholder="0912 345 678&#10;0987 654 321"></textarea></label><label class="tich rong" data-k="ds" hidden><input type="checkbox" name="dep"> Chỉ hiện số đủ 7 quẻ tốt</label>' +
        '<label class="rong" data-k="xe" hidden>Phần số trên biển, 4 hoặc 5 số<input class="so-to" name="xe" inputmode="numeric" maxlength="7" autocomplete="off" value="' + (L.xe || '123.45') + '"></label>' +
        '<label data-k="cty" hidden>Cụm chữ thứ nhất<input name="c1" maxlength="60" autocomplete="off" placeholder="An Phú"></label><label data-k="cty" hidden>Cụm chữ thứ hai<input name="c2" maxlength="60" autocomplete="off" placeholder="Hưng Thịnh"></label><p class="mo rong" data-k="cty" hidden>Tên có số tiếng chẵn thì chia đôi. Tên lẻ thì cụm đầu ít hơn một tiếng.</p>' +
        '<label data-k="ten" hidden>Họ<input name="t1" maxlength="30" autocomplete="off" placeholder="Nguyễn"></label><label data-k="ten" hidden>Chữ đệm và tên<input name="t2" maxlength="60" autocomplete="off" placeholder="Văn An"></label>', function (f, kq) {
        return kieu === 'ds' ? nhieu(f, kq) : kieu === 'cty' ? ten(f.c1.value, f.c2.value, 'Cụm thứ nhất', 'Cụm thứ hai', kq) : kieu === 'ten' ? ten(f.t1.value, f.t2.value, 'Họ', 'Chữ đệm và tên', kq) : so1(f, kq, kieu === 'xe');
      }, '', function (f) { var xe = kieu === 'xe', x = xe || kieu === 'sim' ? C.xemSo((xe ? f.xe : f.sim).value, xe) : null; return x ? C.vietLk('sim-so', xe ? { xe: x.so } : { so: x.so }) : ''; }); if (kieu === 'xe') doi('xe');
      function doi(k) { kieu = k; $$('[data-k]', r.f).forEach(function (x) { x.hidden = x.dataset.k !== k; }); r.lam(); }
      tabs(g, '', doi);
      $('.kq', g).onclick = function (e) { var b = e.target.closest('[data-xem]'); if (!b) return; r.f.sim.value = sd(b.dataset.xem); $('[data-v="sim"]', g).click(); g.scrollIntoView({ block: 'start' }); };
    },
    'cung-sao': function (g) {
      dung(g, oNgay('n', 'Ngày sinh dương lịch', docLk('cung-sao').sinh || { d: 15, m: 6, y: C.NAM_SINH }), function (f, kq) {
        var n = lay(f, 'n'); if (!n) { kq.innerHTML = SAI; return ''; } var s = C.cungSao(n.d, n.m, n.y), a = am(n), p = s.giap;
        kq.innerHTML = '<div class="cs"><div>' + chom(s.so) + '</div><div><p class="kq-lon">' + s.ten + (p ? ' hoặc ' + p.ten : '') + '</p><p>' + (p ? 'Mặt Trời sang cung ' + p.ten + ' vào khoảng <b>' + (p.gio === 24 ? 'nửa đêm' : p.gio + ' giờ') + '</b> ngày này, giờ Việt Nam. Sinh trước lúc đó là ' + s.ten + ', sinh sau là ' + p.ten + '.' : 'Biểu tượng là ' + s.hinh + '. ' + SAO_Y[s.so]) + '</p></div></div>' +
          hang([['Nhóm', s.nhom + (p ? ' hoặc ' + p.nhom : '')], ['Bắt đầu từ tiết', s.khi + (p ? ' hoặc ' + p.khi : '')], ['Con giáp', XN.canChiNam(a.y) + ', mệnh ' + XN.menhNam(a.y).hanh], ['Ngày âm', tenAm(a)]]) + '<div class="co-tranh">' + anhCon(a.y, 104) + '<p>Tây xem sao, ta xem con giáp. Bạn thuộc <b>' + s.ten + '</b> và cầm tinh con <b>' + XN.CHI[(a.y + 8) % 12] + '</b>.</p></div>';
        return 'Sinh ' + ngan(n) + ': cung ' + s.ten + (p ? ' hoặc ' + p.ten : '') + ', tuổi ' + XN.canChiNam(a.y) + '.';
      }, '', function (f) { return C.vietLk('cung-sao', { sinh: lay(f, 'n') }); });
    },
    /* Can của ngày sinh. Hiện trên trang Mệnh lý khi mở bằng link có ngày sinh, lời giải lấy từ bảng mười thiên can sẵn trong trang. */
    'nhat-chu': function (g) {
      dung(g, oNgay('n', 'Ngày sinh dương lịch', docLk('nhat-chu').sinh || { d: 15, m: 6, y: C.NAM_SINH }), function (f, kq) {
        var n = lay(f, 'n'); if (!n) { kq.innerHTML = SAI; return ''; } var can = XN.ngay(n.d, n.m, n.y).canChi.ngay.split(' ')[0], o = null, a = am(n);
        $$('.than-bai tr.noi').forEach(function (r) { r.classList.remove('noi'); });
        $$('.than-bai tr').forEach(function (r) { var c = r.cells; if (!c[0] || c[0].tagName !== 'TD' || c[0].textContent.split(',').map(function (x) { return x.trim(); }).indexOf(can) < 0) return; r.classList.add('noi'); if (!o && /^(Dương|Âm) /.test(c[1].textContent.trim())) o = [c[1].textContent.trim(), c[2].textContent.trim()]; });
        kq.innerHTML = '<p class="kq-lon">Nhật chủ ' + can + (o ? ', ' + o[0] : '') + '</p>' + (o ? '<p>Sách hay ví như ' + o[1].charAt(0).toLowerCase() + o[1].slice(1) + '. Hàng của can ' + can + ' được tô nền trong các bảng bên dưới.</p>' : '') + hang([['Ngày sinh', du(n)], ['Âm lịch', tenAm(a) + ' năm ' + XN.canChiNam(a.y)], ['Mệnh năm sinh', XN.menhNam(a.y).hanh + ' (' + XN.menhNam(a.y).ten + '), khác với nhật chủ']]) + '<p>Có thêm giờ sinh thì <a href="/p/bat-tu.html">lập lá số Bát Tự</a> để xem đủ bốn trụ.</p>';
        return 'Sinh ' + ngan(n) + ': nhật chủ ' + can + (o ? ', ' + o[0] + ', ví như ' + o[1].charAt(0).toLowerCase() + o[1].slice(1) : '') + '.';
      }, '', function (f) { return C.vietLk('nhat-chu', { sinh: lay(f, 'n') }); });
    },
    'huong-nha': function (g) {
      var HG = ['Bắc', 'Đông Bắc', 'Đông', 'Đông Nam', 'Nam', 'Tây Nam', 'Tây', 'Tây Bắc'];
      var L = docLk('huong-nha'); dung(g, '<label>Năm sinh âm lịch<input name="s" type="number" inputmode="numeric" min="1920" max="2040" value="' + (L.sinh || C.NAM_SINH) + '"></label>' + gioi('g', L.gioi ? '1' : '') + '<label class="rong">Nhà bạn đang quay về hướng<select name="h"><option value="">Chưa biết</option>' + HG.map(function (x) { return '<option' + (x === L.huong ? ' selected' : '') + '>' + x + '</option>'; }).join('') + '</select></label>', function (f, kq) {
        var s = so(f.s.value); if (s < 1920 || s > 2040) { kq.innerHTML = '<p class="loi-nhap">Năm sinh nhận từ 1920 đến 2040.</p>'; return ''; } var c = C.cungPhi(s, !!f.g.value), b = C.batTrach(c), m = {}, h = f.h.value; b.forEach(function (x) { m[x.huong] = x; });
        var v = '<svg class="la-ban" viewBox="-200 -200 400 400" role="img" aria-label="La bàn tám hướng của cung ' + c.ten + '"><path fill="' + MUC + '" d="M0-198C110-197 198-112 197 1S108 198-1 197-198 108-197-2-109-198 0-198z"/>';
        HG.forEach(function (t, i) { var a = (i * 45 - 112.5) * Math.PI / 180, e = a + Math.PI / 4, q = (a + e) / 2, o = m[t], r = 184; v += '<path stroke="' + MUC + '" stroke-width="5" fill="' + (o.tot ? '#2f8f6b' : '#efe9d8') + '" d="M0 0L' + (r * Math.cos(a)).toFixed(1) + ' ' + (r * Math.sin(a)).toFixed(1) + 'A' + r + ' ' + r + ' 0 0 1 ' + (r * Math.cos(e)).toFixed(1) + ' ' + (r * Math.sin(e)).toFixed(1) + 'z"/>' + (t === h ? '<path fill="' + VANG + '" stroke="' + MUC + '" stroke-width="4" d="M' + (178 * Math.cos(q)).toFixed(1) + ' ' + (178 * Math.sin(q)).toFixed(1) + 'm-9 0a9 9 0 1 0 18 0a9 9 0 1 0-18 0"/>' : '') + '<g text-anchor="middle" fill="' + (o.tot ? '#fff' : MUC) + '"><text class="hg" x="' + (134 * Math.cos(q)).toFixed(1) + '" y="' + (134 * Math.sin(q) - 2).toFixed(1) + '">' + t + '</text><text class="hs" x="' + (134 * Math.cos(q)).toFixed(1) + '" y="' + (134 * Math.sin(q) + 17).toFixed(1) + '">' + o.ten + '</text></g>'; });
        v += '<circle r="54" fill="' + GIAY + '" stroke="' + MUC + '" stroke-width="7"/><path fill="#d2391f" stroke="' + MUC + '" stroke-width="4" stroke-linejoin="round" d="M0-44l11 40H-11z"/><path fill="' + MUC + '" d="M0 44L11 4H-11z"/></svg>'; var tot = b.filter(function (x) { return x.tot; }), xau = b.filter(function (x) { return !x.tot; }), t1 = function (n) { return tot.filter(function (x) { return x.ten === n; })[0].huong; };
        kq.innerHTML = '<div class="hn-kq"><div>' + v + '</div><div><p class="kq-lon">Cung ' + c.ten + ', ' + (c.dong ? 'Đông' : 'Tây') + ' tứ mệnh</p><p>' + (f.g.value ? 'Nữ' : 'Nam') + ' tuổi ' + XN.canChiNam(s) + ', cung ' + c.ten + ' hành ' + c.hanh + '.' + (h ? ' Nhà quay hướng <b>' + h + '</b> gặp ' + m[h].ten + ', ' + (m[h].tot ? 'thuộc nhóm hướng hợp.' : 'thuộc nhóm nên tránh. Nhà đã xây rồi thì xem phần bếp và giường bên dưới, dễ xoay hơn xoay nhà.') : '') + '</p>' + hang([['Hướng hợp', tot.map(function (x) { return x.huong; }).join(', ')], ['Nên tránh', xau.map(function (x) { return x.huong; }).join(', ')], ['Cửa chính', 'Ưu tiên ' + t1('Sinh Khí') + ', rồi ' + t1('Diên Niên')], ['Bàn thờ nhìn ra', t1('Phục Vị') + ' hoặc ' + t1('Thiên Y')], ['Đầu giường', 'Quay về ' + t1('Thiên Y') + ' hoặc ' + t1('Phục Vị')], ['Bếp', 'Lưng bếp ở phía nên tránh, mặt bếp nhìn về ' + t1('Sinh Khí') + ' hoặc ' + t1('Thiên Y')]]) + '</div></div>' + bang(['Hướng', 'Gọi là', 'Sách ghi'], b.map(function (x) { return ['<b>' + x.huong + '</b>', moc(x.tot ? 1 : -1, x.ten), hoa(x.y)]; }));
        return (f.g.value ? 'Nữ ' : 'Nam ') + s + ' ' + XN.canChiNam(s) + ': cung ' + c.ten + ', hướng hợp ' + tot.map(function (x) { return x.huong + ' (' + x.ten + ')'; }).join(', ') + '; nên tránh ' + xau.map(function (x) { return x.huong; }).join(', ') + '.';
      }, '', function (f) { return C.vietLk('huong-nha', { sinh: so(f.s.value), gioi: !!f.g.value, huong: f.h.value }); });
    },
    'ngay-gio': function (g) {
      var L = docLk('ngay-gio'), r, kq0, n0 = { d: 1, m: 3, y: H.y }; if (cach(n0) > 0) n0.y--; if (L.mat) n0 = L.mat;
      r = dung(g, '<label class="rong">Bạn nhớ ngày mất theo<select name="k"><option value="d">Dương lịch</option><option value="a"' + (L.lich ? ' selected' : '') + '>Âm lịch</option></select></label>' + oNgay('n', 'Ngày mất', n0) + '<label class="tich rong"><input type="checkbox" name="nh"' + (L.nhuan ? ' checked' : '') + '> Tháng nhuận</label><label class="rong">Tên hoặc vai vế, để ghi vào lịch<input name="ten" maxlength="40" placeholder="Ông nội" autocomplete="off"></label>', function (f, kq) {
        var a = f.k.value === 'a', x = { d: so(f.nd.value), m: so(f.nm.value), y: so(f.ny.value) }, n; f.nh.parentNode.hidden = !a; n = a ? (x.y >= 1900 && x.y <= 2090 ? XN.sangDuong(x.d, x.m, x.y, f.nh.checked) : null) : lay(f, 'n');
        if (!n || n.y > 2090) { kq0 = null; kq.innerHTML = '<p class="loi-nhap">' + (a ? 'Lịch âm năm này không có ngày đó' + (f.nh.checked ? ' trong tháng nhuận' : '') + '. Bạn xem lại ngày, tháng.' : 'Ngày này không có thật. Bạn xem lại ba ô ở trên.') + '</p>'; return ''; }
        var m = C.mocGio(n, 10), ke = m.gio.filter(function (z) { return cach(z.ngay) >= 0; })[0], ten = f.ten.value.trim(); kq0 = { m: m, ten: ten };
        function d2(z) { return '<b>' + du(z) + '</b><br><small>' + noi(cach(z)) + '</small>'; }
        kq.innerHTML = '<p>Mất ngày ' + du(n) + ', tức ' + tenAm(m.am) + ' năm ' + XN.canChiNam(m.am.y) + '.</p>' + (ke ? '<p class="kq-lon">' + ke.ten + ': ' + du(ke.ngay) + '</p>' : '') + hang([['49 ngày', d2(m.n49)], ['100 ngày', d2(m.n100)]].concat(m.gio.slice(0, 2).map(function (z) { return [z.ten, d2(z.ngay)]; }))) + (m.am.nhuan ? '<p class="ghi-chu">Người mất vào tháng nhuận thì các năm sau làm giỗ ở tháng thường cùng tên.</p>' : '') + (m.gio.some(function (z) { return z.lui; }) ? '<p class="ghi-chu">Năm nào tháng ' + m.am.m + ' chỉ có 29 ngày thì giỗ vào ngày 29.</p>' : '') + '<h3>Giỗ mười năm</h3>' + bang(['Lễ', 'Ngày giỗ chính', 'Hôm trước, cúng tiên thường'], m.gio.map(function (z) { return [z.ten, du(z.ngay), du(z.truoc)]; })) + '<details><summary>Các tuần thất, bảy ngày một lần</summary>' + bang(['Tuần', 'Ngày'], m.tuan.map(function (z) { return ['Tuần thứ ' + z.thu, du(z.ngay)]; })) + '</details>';
        return (ten ? ten + ', ' : '') + 'mất ' + ngan(n) + ' (' + tenAm(m.am) + ' ' + XN.canChiNam(m.am.y) + '). 49 ngày: ' + ngan(m.n49) + '. 100 ngày: ' + ngan(m.n100) + '. ' + m.gio.map(function (z) { return z.ten + ': ' + ngan(z.ngay); }).join('. ') + '.';
      }, nut + ' chinh" data-ics>Lưu vào lịch điện thoại</button>', function (f) { var a = f.k.value === 'a'; return C.vietLk('ngay-gio', { mat: { d: so(f.nd.value), m: so(f.nm.value), y: so(f.ny.value) }, lich: a ? 'am' : '', nhuan: a && f.nh.checked ? '1' : '' }); });
      $('[data-ics]', g).onclick = function () { if (!kq0) return; var t = kq0.ten ? ' ' + kq0.ten : '', m = kq0.m; taiTep('ngay-gio.ics', 'text/calendar', C.ics([{ ngay: m.n49, ten: 'Lễ 49 ngày' + t }, { ngay: m.n100, ten: 'Lễ 100 ngày' + t }].concat(m.gio.map(function (z) { return { ngay: z.ngay, ten: z.ten + t, ta: 'Âm lịch ' + tenAm(m.am) }; })), 'Ngày giỗ' + t)); };
    },
    'day-thang': function (g) {
      var kq0, L = docLk('day-thang'); dung(g, oNgay('n', 'Ngày sinh của bé, dương lịch', L.sinh || C.congNgay(H, -10)) + '<label>Bé là<select name="g"><option value="">Bé trai</option><option value="1"' + (L.gioi ? ' selected' : '') + '>Bé gái</option></select></label><label>Lệ nhà bạn<select name="l">' + chon([['lui', 'Gái lùi hai, trai lùi một'], ['troi', 'Trai trồi một, gái sụt hai'], ['dung', 'Đúng ngày âm lịch'], ['duong', 'Đúng ngày dương lịch']], L.le || 'lui') + '</select></label>', function (f, kq) {
        var n = lay(f, 'n'); if (!n) { kq.innerHTML = SAI; return ''; } var gai = !!f.g.value, r = C.dayThang(n, gai, f.l.value); kq0 = r;
        function o(t, z, y) { return '<li><b>' + t + '</b><span class="dt-ng">' + du(z) + '</span><small>Âm lịch ' + tenAm(am(z)) + '. ' + noi(cach(z)) + '.' + (y ? ' ' + y : '') + '</small></li>'; }
        kq.innerHTML = '<p>Bé sinh ' + du(n) + ', âm lịch ' + tenAm(r.am) + ' năm ' + XN.canChiNam(r.am.y) + '.</p><ul class="dt">' + o('Đầy cữ', r.cu, gai ? 'Bé gái tính 9 ngày.' : 'Bé trai tính 7 ngày.') + o('Đầy tháng', r.thang) + o('Thôi nôi', r.nam) + '</ul>' + (r.lui ? '<p class="ghi-chu">Tháng cần tính chỉ có 29 ngày nên trang lấy ngày cuối tháng rồi mới lùi hay trồi theo lệ.</p>' : '');
        return 'Bé sinh ' + ngan(n) + ' (' + tenAm(r.am) + ' âm). Đầy cữ ' + ngan(r.cu) + ', đầy tháng ' + ngan(r.thang) + ', thôi nôi ' + ngan(r.nam) + '.';
      }, nut + '" data-ics>Lưu vào lịch điện thoại</button>', function (f) { return C.vietLk('day-thang', { sinh: lay(f, 'n'), gioi: !!f.g.value, le: f.l.value }); });
      var c = d.createElement('div'); c.className = 'dt-do'; c.innerHTML = '<h3>Danh sách đồ cúng, bấm để đánh dấu</h3><div class="dt-cot">' + [['mam', 'Đầy tháng'], ['nam', 'Thôi nôi']].map(function (k) { return '<fieldset><legend>' + k[1] + '</legend>' + DO_CUNG[k[0]].map(function (x) { return '<label class="tich"><input type="checkbox">' + x[0] + (x[1] ? '' : ' <small>(tùy nhà)</small>') + '</label>'; }).join('') + '</fieldset>'; }).join('') + '</div>'; g.appendChild(c);
      $('[data-ics]', g).onclick = function () { if (kq0) taiTep('day-thang-thoi-noi.ics', 'text/calendar', C.ics([{ ngay: kq0.thang, ten: 'Cúng đầy tháng cho bé' }, { ngay: kq0.nam, ten: 'Cúng thôi nôi cho bé' }], 'Đầy tháng, thôi nôi')); };
    }
  });

/* ===== Mệnh lý: Bát Tự và Huyền Không nằm ở menh-ly.js, menh-ly.css riêng; Tử Vi, Gieo quẻ, Lập cực nằm ở chuyen-gia.js, chuyen-gia.css, tải nối sau. Chỉ trang nào có mới tải (dung.mjs chèn tệp này sau cong-cu-them.js). ===== */
  var CHUYEN_GIA = { 'la-so-tu-vi': 1, 'gieo-que': 1, 'lap-cuc': 1 };
  function napMenhLy(g) {
    var ten = g.dataset.xn;
    function loi() { g.innerHTML = '<div class="ghi-chu"><p>Chưa tải được công cụ. Bạn xem lại mạng rồi thử lại.</p>' + nut + ' chinh">Tải lại</button></div>'; $('.nut', g).onclick = function () { location.reload(); }; }
    g.innerHTML = '<p class="mo" role="status">Ông Đồ đang mài mực, bạn chờ một chút…</p>'; g.style.minHeight = '70vh';
    if (!window.XNUI) {
      window.XNUI = { d: d, H: H, nut: nut, GOC: GOC, TRANG: TRANG, $: $, $$: $$, hai: hai, so: so, ngan: ngan, hoa: hoa, chep: chep, ic: ic, canh: canh, napCu: napCu, anhCon: anhCon, sach: sach, du: du, chon: chon, oNgay: oNgay, lay: lay, dat: dat, SAI: SAI, hang: hang, bang: bang, moc: moc, taiTep: taiTep, tab: tab, tabs: tabs, napAnh: napAnh, cho: [], bo: {} };
    }
    XNUI.cho.push([ten, g]);
    function xa() { XNUI.cho = XNUI.cho.filter(function (x) { if (!XNUI.dung || !XNUI.dung[x[0]]) return true; XNUI.dung[x[0]](x[1]); x[1].style.minHeight = ''; }); }
    function bo(t, xong) { // mỗi bó chỉ tải một lần, ai xin sau thì chờ chung
      var b = XNUI.bo[t]; if (b) { if (b.xong) xong(); else b.doi.push(xong); return; } b = XNUI.bo[t] = { doi: [xong] };
      var c = d.createElement('link'), s = d.createElement('script'); c.rel = 'stylesheet'; c.href = GOC + t + '.css'; d.head.appendChild(c);
      s.src = GOC + t + '.js'; s.onerror = loi; s.onload = function () { b.xong = true; b.doi.forEach(function (f) { f(); }); }; d.head.appendChild(s);
    }
    bo('menh-ly', function () { xa(); if (CHUYEN_GIA[ten]) bo('chuyen-gia', xa); });
  }
  Object.assign(KHOI, { 'bat-tu': napMenhLy, 'huyen-khong': napMenhLy, 'la-so-tu-vi': napMenhLy, 'gieo-que': napMenhLy, 'lap-cuc': napMenhLy });

/* ===== Trang Công cụ (/p/cong-cu.html): chọn công cụ bên trái là dùng ngay bên phải, "Xem chi tiết" sang trang riêng. dung.mjs chèn tệp này sau menh-ly-nap.js.
     Danh sách do {{ban-cc}} trong noi-dung.mjs in ra, vẫn là link thật nên không có JS thì bấm sang trang riêng như thường.
     Mỗi công cụ chỉ dựng một lần rồi giấu đi, quay lại thì số đã điền còn nguyên. #cc=<trang> trên địa chỉ để nút lùi của trình duyệt và link chia sẻ mở đúng công cụ. ===== */
  KHOI['ban-cc'] = function (g) {
    var ds = $$('a[data-k]', g), nha = {}, dang = '', dayVao = false, TUA = d.title, rong = window.matchMedia('(min-width:900px)'), cho = d.createElement('section');
    cho.className = 'bcc-cho'; cho.hidden = true; cho.setAttribute('aria-labelledby', 'bcc-ten');
    cho.innerHTML = nut + ' bcc-lui">‹ Tất cả công cụ</button><div class="bcc-tua"><img alt="" width="56" height="56"><div><h2 id="bcc-ten" tabindex="-1"></h2><p></p></div><a class="nut">Xem chi tiết</a></div><div class="bcc-than"></div><a class="bcc-ct"><b>Xem chi tiết</b><span></span></a>';
    g.appendChild(cho); g.classList.add('bcc-chay');
    function doCao() { g.style.setProperty('--cao', $('.bcc-ds', g).offsetHeight + 'px'); } doCao(); window.addEventListener('resize', doCao); $$('details', g).forEach(function (x) { x.addEventListener('toggle', doCao); }); // danh sách dài hơn màn hình thì dừng ở mép dưới
    function tim(s) { return ds.filter(function (a) { return a.dataset.cc === s; })[0]; }
    function trenLink() { var m = /^#cc=([\w-]+)$/.exec(location.hash), s = history.state && history.state.cc; return m ? tim(m[1]) : s && tim(s); } // vài công cụ tự xoá phần # nên nhớ thêm trong state
    function mo(a) {
      var s = a.dataset.cc, o = nha[s], t = $('h2', cho); dang = s; TRANG = a.href.split(/[?#]/)[0]; if (window.XNUI) XNUI.TRANG = TRANG; // nút Chép link của công cụ trỏ về trang riêng của nó
      ds.forEach(function (x) { if (x === a) x.setAttribute('aria-current', 'true'); else x.removeAttribute('aria-current'); }); a.closest('details').open = true;
      $('.bcc-tua img', cho).src = $('img', a).src; t.textContent = a.textContent; $('.bcc-tua p', cho).textContent = a.dataset.mo; $('.bcc-tua a', cho).href = $('.bcc-ct', cho).href = a.href; $('.bcc-ct span', cho).textContent = a.textContent + ': cách dùng và giải thích đầy đủ'; d.title = a.textContent + ' | Lịch Xưa';
      cho.hidden = false; g.classList.add('dang-mo'); Object.keys(nha).forEach(function (k) { nha[k].hidden = k !== s; });
      if (o) return;
      o = nha[s] = d.createElement('div'); o.setAttribute('data-xn', a.dataset.k); a.dataset.o && a.dataset.o.split('&').forEach(function (p) { p = p.split('='); o.dataset[p[0]] = p[1]; });
      $('.bcc-than', cho).appendChild(o);
      try { KHOI[a.dataset.k](o); o.classList.add('xong'); } catch (e) { if (window.console) console.error(s, e); o.innerHTML = '<p>Công cụ này chưa mở được ở đây. <a href="' + a.href + '">Mở trang riêng</a>.</p>'; }
    }
    function dong() { dang = ''; cho.hidden = true; g.classList.remove('dang-mo'); d.title = TUA; ds.forEach(function (x) { x.removeAttribute('aria-current'); }); }
    function toi() { var y = cho.getBoundingClientRect().top; if (y < 0 || y > innerHeight * .4 || !rong.matches) cho.scrollIntoView(); $('h2', cho).focus({ preventScroll: true }); }
    ds.forEach(function (a) {
      a.addEventListener('click', function (e) {
        if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button) return; e.preventDefault();
        if (dang !== a.dataset.cc) { mo(a); dayVao = true; try { history.pushState({ cc: a.dataset.cc }, '', '#cc=' + a.dataset.cc); } catch (x) {} } toi();
      });
    });
    $('.bcc-lui', cho).onclick = function () { var a = tim(dang); if (dayVao && history.state && history.state.cc) history.back(); else { dong(); try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {} } if (a) setTimeout(function () { if (g.getBoundingClientRect().top < 0) g.scrollIntoView(); a.focus({ preventScroll: true }); }, 60); };
    window.addEventListener('popstate', function () { var a = trenLink(); if (a) { if (dang !== a.dataset.cc) mo(a); } else if (!location.hash) { if (rong.matches) mo(ds[0]); else dong(); } });
    var dau = trenLink(); if (dau) { mo(dau); setTimeout(function () { cho.scrollIntoView(); }, 0); } else if (rong.matches) mo(ds[0]);
  };
  /* Các cụm công cụ (details.cum) ở trang Công cụ và menu của ứng dụng: nhớ cụm nào bạn đã mở hoặc gập, cụm có công cụ đang dùng thì luôn mở. */
  function gapCum() {
    var nho = {}; try { nho = JSON.parse(localStorage.getItem('xn-cum')) || {}; } catch (e) {}
    $$('details.cum').forEach(function (c) {
      var k = c.dataset.cum; if ($('[aria-current]', c)) c.open = true; else if (k in nho) c.open = !!nho[k];
      $('summary', c).addEventListener('click', function () { nho[k] = c.open ? 0 : 1; try { localStorage.setItem('xn-cum', JSON.stringify(nho)); } catch (e) {} });
    });
  }

  /* ===== Chân trang (theme/chan.html): trời theo giờ thật, tờ lịch xé được, lời ông theo mục đang trỏ, ao có lục bình, bèo, sen =====
     Ghép vào giao-dien.js ở dấu CONG_CU_THEM. Không có đoạn này thì mọi đường dẫn ở chân trang vẫn bấm được. */
  function chanTrang() {
    var f = $('.chan-trang'), to = f && $('.to-lich', f); if (!to) return;
    var it = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;
    var CHI = XN.ngay(H.d, H.m, H.y).lucNham, xem = { d: H.d, m: H.m, y: H.y };
    function nay() { return XN.homNay(); }
    function cung(a, b) { return a.d === b.d && a.m === b.m && a.y === b.y; }
    function dich(n, k) { return XN.tuJd(XN.jd(n.d, n.m, n.y) + k); }

    /* Hình trăng đúng ngày âm: a là ngày âm 1..30, phần sáng màu vàng */
    function trang(a, r) {
      var p = (a - 1) / 29.53 * 2 * Math.PI, k = Math.cos(p), x = Math.abs(k * r).toFixed(1);
      return '<svg viewBox="' + [-r - 4, -r - 4, 2 * r + 8, 2 * r + 8].join(' ') + '" aria-hidden="true"><circle r="' + r + '" fill="#33558b"/><path fill="#f3b61f"' + (p > Math.PI ? ' transform="scale(-1 1)"' : '') + ' d="M0 ' + -r + 'A' + r + ' ' + r + ' 0 0 1 0 ' + r + 'A' + x + ' ' + r + ' 0 0 ' + (k > 0 ? 0 : 1) + ' 0 ' + -r + 'z"/><circle r="' + r + '" fill="none" stroke="#1b1a18" stroke-width="' + (r / 9).toFixed(1) + '"/></svg>';
    }

    /* ---- Trời: sáng sớm, ban ngày, chiều, đêm. Mặt trời đi từ 5 giờ đến 18 giờ 30, mặt trăng đi phần còn lại. ---- */
    var troi = $('.troi', f), nutTroi = $('.nut-troi', f), ep = null;
    function veTroi() {
      var h = nay(), g = h.h + h.p / 60, ngay = g >= 5 && g < 18.5, buoi = g < 5 || g >= 18.5 ? 'dem' : g < 7 ? 'som' : g < 16.5 ? 'ngay' : 'chieu';
      var t = ngay ? (g - 5) / 13.5 : ((g + 5.5) % 24) / 10.5;
      if (ep) { t = ep === (ngay ? 'ngay' : 'dem') ? t : .5; if (ep !== (ngay ? 'ngay' : 'dem')) buoi = ep; }
      troi.dataset.buoi = buoi; troi.style.setProperty('--di', (10 + t * 80).toFixed(1) + '%'); troi.style.setProperty('--cao', (Math.pow(2 * t - 1, 2) * 100).toFixed(0) + '%');
      f.classList.toggle('ban-dem', buoi === 'dem'); nutTroi.textContent = buoi === 'dem' ? 'Cho trời sáng' : 'Cho đêm xuống';
    }
    nutTroi.hidden = false; nutTroi.onclick = function () { ep = f.classList.contains('ban-dem') ? 'ngay' : 'dem'; veTroi(); };

    /* ---- Tờ lịch treo ---- */
    function sapToi(n) { // rằm hoặc mùng 1 gần nhất kể từ ngày n (không tính chính ngày đó)
      for (var i = 1; i < 32; i++) { var q = dich(n, i), a = XN.sangAm(q.d, q.m, q.y); if (a.d === 1 || a.d === 15) return { con: i, ten: tenRam(a) }; }
    }
    function tenRam(a) { return (a.d === 15 ? 'rằm' : 'mùng 1') + ' tháng ' + (a.m === 1 ? 'Giêng' : a.m === 12 ? 'Chạp' : a.m) + (a.nhuan ? ' nhuận' : ''); }
    function noiGio(n) {
      if (!cung(xem, nay())) return 'Giờ hoàng đạo: ' + n.gioHD.map(function (g) { return g.chi; }).join(', ') + '.';
      var c = CHI[Math.floor((nay().h + 1) / 2) % 12], tot = n.gioHD.some(function (g) { return g.chi === c.chi; });
      return 'Đang giờ ' + c.chi + ' (' + c.gio.replace('-', ' đến ') + ' giờ), ' + (tot ? '<b>giờ hoàng đạo</b>.' : 'giờ thường.');
    }
    function to1() {
      var n = XN.ngay(xem.d, xem.m, xem.y), s = sapToi(xem);
      $('.troi-trang', troi).innerHTML = trang(n.al.d, 30);
      return '<p class="tl-thu">' + n.thu + '</p><p class="tl-so' + (n.thuSo === 0 ? ' cn' : '') + '">' + n.d + '</p><p class="tl-thang">Tháng ' + n.m + ' năm ' + n.y + '</p>' +
        '<p class="tl-am">' + trang(n.al.d, 30) + '<span><b>' + hoa(tenAm(n.al)) + '</b>Ngày ' + n.canChi.ngay + '</span></p><p class="tl-gio">' + noiGio(n) + ' Còn ' + s.con + ' ngày tới ' + s.ten + '.</p>';
    }
    to.innerHTML = '<div class="tl-chong"><div class="tl-to" aria-live="polite"></div>' + nut + ' tl-lui" aria-label="Lùi một ngày">‹</button>' + nut + ' tl-toi" aria-label="Xé sang ngày sau">›</button></div>' +
      '<div class="tl-tim"><label>Tới ngày <input type="date" min="1900-01-01" max="2100-12-31"></label><a class="nut tl-xem">Xem kỹ ngày này</a></div>';
    var chong = $('.tl-chong', to), la = $('.tl-to', to), o = $('input', to);
    function dat(n, chieu) {
      if (!n || n.y < 1900 || n.y > 2100) return;
      var cu = la.cloneNode(true); xem = { d: n.d, m: n.m, y: n.y }; la.innerHTML = to1(); o.value = iso(xem); $('.tl-xem', to).href = lk(xem);
      if (!chieu || it) return;
      $$('.tl-roi', chong).forEach(function (e) { e.remove(); });
      if (chieu < 0) cu = la.cloneNode(true); // lùi: tờ cũ bay về dán lại lên tập
      cu.className = 'tl-to tl-roi' + (chieu < 0 ? ' ve' : ''); cu.removeAttribute('aria-live'); cu.setAttribute('aria-hidden', 'true'); chong.appendChild(cu);
      cu.addEventListener('animationend', function () { cu.remove(); });
    }
    dat(xem);
    $('.tl-toi', to).onclick = function () { dat(dich(xem, 1), 1); };
    $('.tl-lui', to).onclick = function () { dat(dich(xem, -1), -1); };
    o.onchange = function () { var n = tuIso(o.value); if (n && !cung(n, xem)) dat(n, XN.jd(n.d, n.m, n.y) > XN.jd(xem.d, xem.m, xem.y) ? 1 : -1); };

    /* Tệp lịch nhắc rằm, mùng 1 trong 12 tháng tới, báo trước 1 ngày */
    var nhac = $('.nut-nhac', f), ghi = $('.ong-loi', f), chao = ghi.innerHTML;
    nhac.hidden = false; nhac.onclick = function () {
      var ds = [], n = nay(); for (var i = 0; i < 366; i++) { var q = dich(n, i), a = XN.sangAm(q.d, q.m, q.y); if (a.d === 1 || a.d === 15) ds.push({ ngay: q, ten: hoa(tenRam(a)), ta: 'Âm lịch ' + a.d + '/' + a.m + '. Xem ngày trên www.lichxua.com', truoc: 1 }); }
      var u = URL.createObjectURL(new Blob([XN.cc.ics(ds, 'Rằm và mùng 1')], { type: 'text/calendar' })), l = d.createElement('a'); l.href = u; l.download = 'ram-mung-mot.ics'; d.body.appendChild(l); l.click(); l.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 4000);
      ghi.innerHTML = '<b>Ông Đồ Nghiên:</b> Đã tải tệp ' + ds.length + ' ngày rằm, mùng 1. Bạn mở tệp để thêm vào lịch, máy sẽ nhắc trước một ngày.';
    };

    /* ---- Lời ông theo mục đang trỏ ---- */
    function noiMuc(e) { var a = e.target.closest && e.target.closest('a[data-ta]'); if (a) ghi.innerHTML = '<b>' + a.textContent.trim() + '.</b> ' + a.dataset.ta; }
    $$('.nha', f).forEach(function (g) { g.addEventListener('mouseover', noiMuc); g.addEventListener('focusin', noiMuc); g.addEventListener('mouseleave', function () { ghi.innerHTML = chao; }); });

    /* ---- Ao: lục bình, bèo, sen có sẵn trong trang; bấm mặt nước thì mọc thêm một khóm (dùng lại hình đã tải, tối đa 12 khóm rồi khóm cũ nhường chỗ) ---- */
    var ao = $('.chan-ao', f), lan = $('.ao-lan', ao), CAY = [['luc-binh', 390, 296], ['sen-noi', 351, 192], ['beo', 294, 97]], luotCay = 0;
    ao.addEventListener('click', function (e) {
      if (e.target.closest('.khung')) return;
      var k = CAY[luotCay++ % 3], b = lan.getBoundingClientRect(), o = d.createElement('span'), cu = $$('.ao-moc', lan), i = new Image(k[1], k[2]); if (cu.length > 11) cu[0].remove();
      o.className = 'ao-moc'; i.className = 'ao-cay c-' + k[0]; i.alt = ''; i.src = GOC + 'tranh/canh/' + k[0] + '.svg'; o.innerHTML = '<i></i>'; o.appendChild(i);
      o.style.left = Math.min(b.width - 44, Math.max(44, e.clientX - b.left)) + 'px'; o.style.top = Math.min(b.height - 6, Math.max(34, e.clientY - b.top)) + 'px'; lan.appendChild(o);
    });

    /* Chỉ cho cảnh cử động khi chân trang đang ở trong màn hình */
    veTroi(); setInterval(function () { if (f.classList.contains('song')) { veTroi(); if (cung(xem, nay())) { var g = $('.tl-gio', la), m = noiGio(XN.ngay(xem.d, xem.m, xem.y)); if (g && g.innerHTML.indexOf(m) !== 0) la.innerHTML = to1(); } } }, 60000);
    if (window.IntersectionObserver) new IntersectionObserver(function (v) { v.forEach(function (x) { f.classList.toggle('song', x.isIntersecting); }); }).observe(f); else f.classList.add('song');
  }
  /* ===== Trang chủ: ngôi làng Đông Hồ (theme/trang-chu.html, trang-chu-2.html, nguon/trang-chu.css) =====
     Ghép vào giao-dien.js ở dấu CONG_CU_THEM. Không có đoạn này thì mọi đường dẫn và danh sách chuyện vẫn dùng được. */
  function trangChu() {
    var it = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches, RONG = innerWidth >= 900;
    function doc(k) { try { return JSON.parse(localStorage.getItem(k)) || []; } catch (e) { return []; } }
    function an(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    function khi(o, f, le) { if (!o) return; if (!window.IntersectionObserver) return f(true); new IntersectionObserver(function (v) { v.forEach(function (x) { f(x.isIntersecting); }); }, { rootMargin: le || '0px' }).observe(o); }
    function motLan(o, f) { var x = 0; khi(o, function (v) { if (v && !x) { x = 1; f(); } }, '500px'); }

    /* Nhớ chuyện đã nghe để đánh dấu trên trang chủ (chỉ lưu trên máy người đọc) */
    if (d.body.classList.contains('trang-bai')) { var q = doc('xn-da-nghe').filter(function (x) { return x !== location.pathname; }); q.unshift(location.pathname); try { localStorage.setItem('xn-da-nghe', JSON.stringify(q.slice(0, 300))); } catch (e) {} }
    /* ---- Khung lời nói: mây uốn lượn, hai góc xoắn, đuôi cong. huong: 'x' đuôi xuống giữa, 'xt' xuống bên trái, 'xp' xuống bên phải, 't' sang trái, 'l' lên trên ---- */
    function mayLoi(e, huong) {
      var cu = '';
      /* Chữ xuống dòng thì hộp vẫn rộng hết cỡ: đo dòng dài nhất rồi thu hộp lại cho vừa */
      function om() {
        var k = e.textContent + '|' + e.className + '|' + e.parentNode.className + '|' + innerWidth; if (k === cu || !e.firstChild) return; cu = k; e.style.width = '';
        var r = d.createRange(), c = getComputedStyle(e); r.selectNodeContents(e); var b = [].slice.call(r.getClientRects()); if (!b.length) { cu = ''; return; }
        var o = e.offsetWidth / (e.getBoundingClientRect().width || 1), dai_ = Math.max.apply(0, b.map(function (x) { return x.right; })) - Math.min.apply(0, b.map(function (x) { return x.left; }));
        e.style.width = Math.ceil(dai_ * o + 1) + (c.boxSizing === 'border-box' ? parseFloat(c.paddingLeft) + parseFloat(c.paddingRight) : 0) + 'px';
      }
      function ve() {
        om();
        var w = e.offsetWidth, h = e.offsetHeight, L = 32, R = 13, g = typeof huong === 'function' ? huong(e) : huong; if (!w || !h) return;
        /* Bốn cạnh đi theo chiều kim đồng hồ, mỗi cạnh chia thành các múi to nhỏ xen nhau */
        var goc = [[L + R, L + 3], [L + w - 3, L + R], [L + w - R, L + h - 3], [L + 3, L + h - R]], dai = [w - 2 * R, h - 2 * R, w - 2 * R, h - 2 * R], chieu = [[1, 0], [0, 1], [-1, 0], [0, -1]], s = '', f = function (v) { return +v.toFixed(1); };
        var duoi = { x: [2, .5, 10, 27], xt: [2, .86, -12, 26], xp: [2, .14, 12, 26], t: [3, .42, -27, 9], p: [1, .5, 27, 9], l: [0, .3, 10, -27] }[g];
        for (var k = 0; k < 4; k++) {
          var c = chieu[k], n = [c[1], -c[0]], x = goc[k][0], y = goc[k][1], so = Math.max(1, Math.round(dai[k] / 32)), tong = 0, rong = [], i;
          for (i = 0; i < so; i++) tong += rong[i] = 1 + .22 * Math.sin(i * 2.4 + k * 1.7);
          if (!k) s = 'M' + f(x) + ' ' + f(y);
          var o = duoi && duoi[0] === k ? Math.min(so - 1, Math.floor(so * duoi[1])) : -1;
          for (i = 0; i < so; i++) {
            var d = dai[k] * rong[i] / tong, u = Math.min(9, d * .3), P = function (t, cao) { return f(x + c[0] * d * t + n[0] * cao) + ' ' + f(y + c[1] * d * t + n[1] * cao); };
            if (i === o) { var a = Math.min(.3, 7 / d), mx = x + c[0] * d * .5 + duoi[2] + n[0] * 3, my = y + c[1] * d * .5 + duoi[3] + n[1] * 3; s += 'C' + P(.06, u * .8) + ' ' + P(.5 - a - .1, u) + ' ' + P(.5 - a, u * .6) + 'Q' + P(.5 - a * .4, u + 12) + ' ' + f(mx) + ' ' + f(my) + 'Q' + P(.5 + a * 1.1, u + 9) + ' ' + P(.5 + a, u * .6) + 'C' + P(.6 + a, u) + ' ' + P(.94, u * .8) + ' ' + P(1, 0); }
            else s += 'C' + P(.1, u) + ' ' + P(.9, u) + ' ' + P(1, 0);
            x += c[0] * d; y += c[1] * d;
          }
          var q = goc[(k + 1) % 4]; s += 'A10.5 10.5 0 1 1 ' + f(q[0]) + ' ' + f(q[1]);
        }
        var xoan = 'M0 0q1 9-6.5 9.5q-6 0-6-5q0-4 4-4q2.8 0 2.8 2.6', W = w + 2 * L, H_ = h + 2 * L;
        e.style.setProperty('--khung', 'url("data:image/svg+xml,' + encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' width='" + W + "' height='" + H_ + "' viewBox='0 0 " + W + ' ' + H_ + "'><g fill='none' stroke='#1b1a18' stroke-linejoin='round' stroke-linecap='round'><path fill='#fdfdf9' stroke-width='3' d='" + s + "Z'/><path stroke-width='2' transform='translate(" + (L + R) + ' ' + (L + 3) + ")' d='" + xoan + "'/><path stroke-width='2' transform='translate(" + (W - L - R) + ' ' + (H_ - L - 3) + ") rotate(180)' d='" + xoan + "'/></g></svg>") + '")');
      }
      if (e) { ve(); if (window.ResizeObserver) new ResizeObserver(ve).observe(e); if (window.MutationObserver) { var mo = new MutationObserver(ve); mo.observe(e.parentNode, { attributes: true, attributeFilter: ['class'] }); mo.observe(e, { childList: true }); } if (d.fonts && d.fonts.ready) d.fonts.ready.then(function () { cu = ''; ve(); }); }
    }

    /* ---- Đọc danh sách chuyện từ feed: trang chủ, Chuyện làng, trang danh mục và trang tìm dùng chung ---- */
    var CHO = [['Văn khấn', 'khan', 'Đình làng', 'dinh-lang'], ['Tết 2027', 'tet', 'Cổng làng', 'cong-lang'], ['Xem ngày', 'viec', 'Gốc đa', 'cay-da'], ['Lễ tết', 'le', 'Đồng làng', 'khom-lua'], ['Kiến thức lịch', 'hoc', 'Lớp học', 'nha-tranh'], ['Nếp nhà', 'nep', 'Nhà ba gian', 'nha-ngoi'], ['Món xưa', 'mon', 'Chợ quê', 'goi-banh'], ['Áo xưa', 'ao', 'Sân phơi lụa', 'vai-phoi'], ['Nghề xưa', 'nghe', 'Xóm thợ', 'lo-gom'], ['Trò chơi và hội làng', 'hoi', 'Sân hội', 'trong-hoi'], ['Chữ nghĩa', 'chu', 'Bàn sách', 'but-nghien'], ['Đất và người', 'dat', 'Bến nước', 'thuyen-nan']];
    function choCua(b) { for (var i = 0; i < CHO.length; i++) if (b.nhan.indexOf(CHO[i][0]) >= 0) return CHO[i]; return null; }
    function khiNao(s) { var x = /^(\d{4})-(\d\d)-(\d\d)/.exec(s || ''); if (!x) return ''; x = { d: +x[3], m: +x[2], y: +x[1] }; var k = -cach(x); return k <= 0 ? 'Hôm nay' : k === 1 ? 'Hôm qua' : k < 30 ? k + ' ngày trước' : ngan(x); }

    /* Feed của Blogger: slug nằm trong ghi chú <!-- xn:slug --> đầu bài, từ đó ra ảnh nhỏ */
    var thu = null;
    function lay(nhan, tu, so_, xong, loi, tim) {
      if (window.FEED_THU) { var tra = function () { var l = thu.filter(function (b) { return (!nhan || b.nhan.indexOf(nhan) >= 0) && (!tim || (b.t + ' ' + b.mo).toLowerCase().indexOf(tim.toLowerCase()) >= 0); }); xong(l.slice(tu, tu + so_), l.length); }; return thu ? tra() : fetch(window.FEED_THU).then(function (r) { return r.json(); }).then(function (j) { thu = j; tra(); }).catch(loi); }
      fetch('/feeds/posts/summary' + (nhan ? '/-/' + encodeURIComponent(nhan) : '') + '?alt=json&start-index=' + (tu + 1) + '&max-results=' + so_ + (tim ? '&q=' + encodeURIComponent(tim) : '')).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (j) {
        var f = j.feed; xong((f.entry || []).map(function (e) {
          var t = (e.summary || e.content || {}).$t || '', s = /<!--\s*xn:([\w-]+)/.exec(t), u = (e.link || []).filter(function (x) { return x.rel === 'alternate'; })[0];
          return { t: e.title.$t, u: u ? u.href : '#', mo: t.replace(/<!--[^]*?-->/g, '').replace(/<[^>]+>/g, '').trim(), nhan: (e.category || []).map(function (c) { return c.term; }), slug: s && s[1], ngay: e.published && e.published.$t };
        }), +f.openSearch$totalResults.$t);
      }).catch(loi);
    }
    function anh(b, to) { return b.slug ? GOC.replace(/web\/[^/]+\/$/, '') + 'anh/bai-viet/' + (to ? '' : 'nho/') + b.slug + '.webp' : b.anh || ''; }

    /* ---- Trang danh mục: khung lời, đánh dấu nơi đang xem, tên nơi trên thẻ khi danh sách gồm nhiều danh mục ---- */
    if (d.body.classList.contains('trang-ds')) {
      mayLoi($('.dau-lang .loi'), 'p');
      var day = $('.day-muc>div'), day_ = /[?&]q=/.test(location.search) ? '' : decodeURIComponent(location.pathname).replace(/\+/g, ' '), o_ = day && $$('a', day).filter(function (x) { return decodeURIComponent(x.pathname) === day_; })[0];
      if (o_) { o_.setAttribute('aria-current', 'page'); day.scrollLeft = o_.offsetLeft - (day.clientWidth - o_.offsetWidth) / 2; }
      danhSach(o_, o_ && o_ === day.firstElementChild);
    }

    /* ---- Danh sách chuyện. Blogger chỉ in ra vài bài một trang nên phần còn lại lấy từ feed; không có JS hoặc feed hỏng thì danh sách gốc vẫn còn.
       Lưới 4 cột luôn kín hàng: có thẻ lớn 2×2 (b-lon), biển tên nơi giãn 2–4 ô (b-2…b-4), ô mời sang nơi khác ở cuối. ---- */
    function danhSach(o_, tatCa) {
      var goc = $('.ds-bai'), m = goc ? goc.closest('.muc') : $('.trang-ds .muc'), pt = $('.phan-trang', m), tim = (/[?&]q=([^&]*)/.exec(location.search) || [])[1], nhan = tim || tatCa ? '' : o_ ? $('span', o_).textContent : decodeURIComponent((/\/label\/([^/?]+)/.exec(location.pathname) || [])[1] || '');
      if (tim) try { tim = decodeURIComponent(tim.replace(/\+/g, ' ')); } catch (e) {}
      function the(b, to, khongNhan) {
        var a = anh(b, to), c = choCua(b);
        return '<article' + (a ? ' class="co-anh"' : '') + '>' + (a ? '<img class="anh-nho" alt="" loading="lazy" decoding="async" width="480" height="270" src="' + an(a) + '">' : '') + '<h3><a href="' + an(b.u) + '">' + an(b.t) + '</a></h3><p>' + an(b.mo.slice(0, 170)) + '</p>' + (c && !khongNhan ? '<small>' + c[0] + '</small>' : '') + '</article>';
      }
      function hong(o) { $$('.anh-nho', o).forEach(function (i) { i.onerror = function () { var a = i.parentNode; i.remove(); a.classList.remove('co-anh'); }; }); }
      /* Danh sách chính: từ năm chuyện thì chuyện đầu là thẻ lớn 2×2; hàng cuối còn hở thì đặt một ô mời sang nơi kế bên */
      function xepGoc(het) {
        var ds = $$('article', goc), n = ds.length, lon = n > 4, ho = (4 - (lon ? n - 1 : n) % 4) % 4, cu = $('.cl-noi', goc), i; if (cu) cu.remove(); if (!n) return;
        ds[0].classList.toggle('b-don', !lon); if (!het || !ho) return;
        CHO.forEach(function (c, k) { if (c[0] === nhan) i = k + 1; }); goc.insertAdjacentHTML('beforeend', bien(CHO[(i || 0) % CHO.length], 'Mời sang')); $('.cl-noi', goc).classList.add('b-' + ho);
      }
      function bien(c, nut) {
        var lk = $$('.nha-dinh a').filter(function (a) { return a.textContent.trim() === c[0]; })[0], u = lk ? lk.getAttribute('href') : '/search/label/' + encodeURIComponent(c[0]), ta = lk ? lk.dataset.ta.replace(/^[^:]*:\s*/, '') : '';
        return '<div class="cl-noi cl-' + c[1] + '"><img alt="" loading="lazy" width="200" height="150" src="' + GOC + 'tranh/canh/' + c[3] + '.svg"><h2><a href="' + an(u) + '">' + c[0] + '</a></h2><p><b>' + c[2] + '</b> ' + an(ta.charAt(0).toUpperCase() + ta.slice(1)) + '</p><span class="cl-het">' + nut + '</span></div>';
      }
      function tenNhan(x) { var n = $('.nhan-bai', x), t = n && n.textContent.split('|')[0], s = d.createElement('small'); if (t && !$('small', x)) { s.textContent = t; x.appendChild(s); } }
      function them(ds, het) { /* so theo pathname: trên điện thoại Blogger thêm ?m=1 vào link nó in ra, feed thì không */
        var cu = $$('h3 a', goc).map(function (a) { return a.pathname; }), o = d.createElement('div'); o.innerHTML = ds.map(function (b, i) { return the(b, !cu.length && !i, nhan); }).join(''); hong(o);
        $$('article', o).forEach(function (x) { if (cu.indexOf($('h3 a', x).pathname) < 0) goc.appendChild(x); }); xepGoc(het);
      }
      function khoi(lop, dau) { var s = d.createElement('section'); s.className = 'cl-muc ' + lop; s.innerHTML = dau + '<div class="ds-bai"></div>'; m.appendChild(s); return $('.ds-bai', s); }

      if (goc) { if (!nhan) $$('article', goc).forEach(tenNhan); xepGoc(); }
      if (/[?&](updated-max|start)=/.test(location.search)) return;

      if (tatCa) {
        if (!goc) return;
        lay('', 0, 5, function (ds) { them(ds); $$('article', goc).slice(5).forEach(function (x) { x.remove(); }); xepGoc(1); if (pt) pt.remove(); }, function () {});
        CHO.forEach(function (c) {
          var o = khoi('cl-' + c[1], ''), s = o.parentNode; s.setAttribute('aria-label', c[0]); o.setAttribute('aria-busy', 'true');
          o.innerHTML = bien(c, 'Vào xem');
          motLan(s, function () {
            lay(c[0], 0, 7, function (ds, t) {
              o.removeAttribute('aria-busy'); if (!ds.length) return s.remove(); if (ds.length === 5) ds.pop(); var n = ds.length; /* biển + chuyện luôn đủ hàng bốn ô */
              $('.cl-het', o).textContent = t > 1 ? 'Xem cả ' + t + ' chuyện' : 'Vào xem'; if (t > 4) s.classList.add('cl-nhieu');
              o.insertAdjacentHTML('beforeend', ds.map(function (b) { return the(b, 0, 1); }).join('')); hong(o); if (n === 4) $('article', o).classList.add('b-lon'); else if (n !== 3 && n !== 7) $('.cl-noi', o).classList.add('b-' + (n < 3 ? 4 - n : 2));
            }, function () { o.removeAttribute('aria-busy'); $('.cl-noi', o).classList.add('b-4'); });
          });
        });
        return;
      }

      /* Một danh mục hoặc một lượt tìm: 13 chuyện đầu, bấm Kể tiếp thêm 12. Ít chuyện thì mời sang nơi khác cho trang khỏi trống */
      function noiKhac(it_) {
        lay('', 0, 30, function (ds) {
          var co = goc ? $$('h3 a', goc).map(function (a) { return a.pathname; }) : [], l = d.createElement('a'); ds = ds.filter(function (b) { l.href = b.u; return co.indexOf(l.pathname) < 0 && (!nhan || b.nhan.indexOf(nhan) < 0); }).slice(0, it_); if (!ds.length) return;
          var o = khoi('cl-khac', '<div class="cl-dau"><h2>Chuyện mới ở nơi khác</h2><a class="nut" href="' + an($('.day-muc a').getAttribute('href')) + '">Tất cả chuyện làng</a></div>'); o.innerHTML = ds.map(function (b) { return the(b); }).join(''); hong(o); if (ds.length < 5) $('article', o).classList.add('b-don');
        }, function () {});
      }
      if (!goc) return noiKhac(9);
      var da = 0, cuoi = d.createElement('div'), nutTiep; cuoi.className = 'cl-tiep'; cuoi.innerHTML = '<button class="nut chinh" type="button">Kể tiếp</button>'; nutTiep = $('button', cuoi); nutTiep.onclick = function () { goi(12); };
      function goi(so_) {
        nutTiep.disabled = true;
        lay(nhan, da, so_, function (ds, t) { var lan1 = !da; nutTiep.disabled = false; if (!ds.length) return lan1 ? noiKhac(9) : cuoi.remove(); da += ds.length; them(ds, da >= t); if (pt) { pt.replaceWith(cuoi); pt = null; } cuoi.hidden = da >= t; if (lan1) noiKhac(t < 9 ? 9 : 5); }, function () { nutTiep.disabled = false; if (da) location.href = '/search' + (nhan ? '/label/' + encodeURIComponent(nhan) : '?q=' + encodeURIComponent(tim || '')); }, tim);
      }
      goi(13);
    }
    if (!d.body.classList.contains('trang-chu')) return;

    /* Tiếng gõ: trống làng và tiếng ván, làm bằng WebAudio nên không tải tệp nào */
    var may;
    function go(cao, dai, to) {
      try {
        may = may || new (window.AudioContext || window.webkitAudioContext)(); var t = may.currentTime, o = may.createOscillator(), g = may.createGain();
        o.frequency.setValueAtTime(cao, t); o.frequency.exponentialRampToValueAtTime(cao * .38, t + dai); g.gain.setValueAtTime(to, t); g.gain.exponentialRampToValueAtTime(.001, t + dai);
        o.connect(g); g.connect(may.destination); o.start(t); o.stop(t + dai);
      } catch (e) {}
    }

    mayLoi($('.lg-noi'), 'x'); mayLoi($('.gd-moi .loi'), 't');
    $$('.dl-loi').forEach(function (e) { mayLoi(e, function () { return innerWidth < 600 ? '' : e.parentNode.classList.contains('phai') ? 'xp' : 'xt'; }); });

    /* ---- 1. Cảnh làng ---- */
    (function () {
      var o = $('.lang'), v = o && $('.lang-ve', o); if (!v) return;
      var daIn = 1, n = XN.ngay(H.d, H.m, H.y), noi_ = $('.lg-noi', v), ep = null, dem = $('.lg-dem', o);
      try { daIn = it || sessionStorage.getItem('xn-in'); sessionStorage.setItem('xn-in', 1); } catch (e) {}

      /* Cảnh sơ (ván màu) và ông Đồ có sẵn trong trang. Phần còn lại tải lần lượt, xong lượt này mới tới lượt sau: 1 vật chuyển động, 2 người quanh ông Đồ, nét mực của cả làng, 3 vật phụ.
         Mạng rất yếu hoặc người đọc bật tiết kiệm dữ liệu thì dừng sau lượt 2, khi mạng khá lên mới in tiếp. */
      var mang = navigator.connection, daVe = '';
      function yeu() { return mang && (mang.saveData || /2g/.test(mang.effectiveType)); }
      function thay(x) { if (!x.offsetParent) return false; var a = x.getBoundingClientRect(); return !x.closest('.v') || x.closest('.di,.vit') || (a.left > -300 && a.left < innerWidth + 300); }
      function luot(k) {
        return Promise.all($$('img[data-luot="' + k + '"][data-src]', v).filter(thay).map(function (x) { return new Promise(function (r) { x.onload = x.onerror = r; x.src = x.dataset.src; x.removeAttribute('data-src'); }); }));
      }
      function inNet() {
        var gan = innerWidth < 600 ? 'lang-gan-nho' : 'lang-gan'; if (daVe === gan || daVe === 'lang-gan') return;
        return Promise.all(['lang-xa', gan].map(function (t) { return fetch(GOC + 'tranh/trang-chu/' + t + '.svg').then(function (r) { if (!r.ok) throw 0; return r.text(); }); })).then(function (s) {
          $$('[data-lop]', v).forEach(function (g, i) { g.innerHTML = s[i].replace(/<style>[^]*?<\/style>/, ''); }); daVe = gan;
          if (!daIn) { daIn = 1; v.classList.add('dang-in'); setTimeout(function () { v.classList.remove('dang-in'); }, 1300); }
        }).catch(function () {});
      }
      function taiCanh() { return luot(1).then(function () { return luot(2); }).then(function () { if (!yeu()) return Promise.resolve(inNet()).then(function () { return luot(3); }); }); }
      if (mang && mang.addEventListener) mang.addEventListener('change', function () { if (!yeu()) taiCanh(); });
      var henCo; addEventListener('resize', function () { clearTimeout(henCo); henCo = setTimeout(taiCanh, 400); });
      khi(v, function (x) { o.classList.toggle('song', x); });

      /* Trời theo giờ thật: mặt trời đi từ 5 giờ đến 18 giờ 30, phần còn lại là trăng đúng ngày âm */
      function troi() {
        var h = new Date(), g = h.getHours() + h.getMinutes() / 60, sang = g >= 5 && g < 18.5, b = !sang ? 'dem' : g < 7 ? 'som' : g < 16.5 ? 'ngay' : 'chieu', t = sang ? (g - 5) / 13.5 : ((g + 5.5) % 24) / 10.5;
        if (ep && ep !== (sang ? 'ngay' : 'dem')) { b = ep; t = .5; }
        o.dataset.buoi = b; var rong = RONG ? [30, 34] : [46, 42]; v.style.setProperty('--di', rong[0] + t * rong[1] + '%'); v.style.setProperty('--cao', Math.pow(2 * t - 1, 2).toFixed(2));
        $('span', dem).textContent = b === 'dem' ? 'Cho trời sáng' : 'Cho đêm xuống'; var hd = GOC + 'tranh/canh/' + (b === 'dem' ? 'mat-troi' : 'mat-trang') + '.svg'; if ($('img', dem).src !== hd) $('img', dem).src = hd;
      }
      $('.lg-trang', v).innerHTML = trang(n); troi(); taiCanh(); setInterval(function () { if (o.classList.contains('song')) troi(); }, 60000);
      dem.onclick = function () { ep = o.dataset.buoi === 'dem' ? 'ngay' : 'dem'; troi(); };

      /* Ông Đồ nói chuyện: bấm vào ông thì đổi câu */
      var y = XN.sangAm(H.d, H.m, H.y).y + 1, con_ = cach(XN.sangDuong(1, 1, y)), g = new Date().getHours(), i = 0;
      var LOI = [g < 10 ? 'Chào buổi sáng. Hôm nay ' + tenAm(n.al) + ' đấy.' : g < 18 ? 'Mời ngồi. Hôm nay ' + tenAm(n.al) + ' đấy.' : 'Tối rồi, ngồi nghe ông kể một chuyện nhé.', 'Ông kể, mấy đứa nhỏ quay lại gửi cho con cháu ở xa.', con_ + ' ngày nữa là Tết ' + XN.canChiNam(y) + '.', 'Cháu thử đánh cái trống đằng kia xem.', 'Kéo xuống dưới có xưởng in, cháu in lấy một tờ tranh mang về.'];
      if (RONG) noi_.textContent = LOI[0];
      $('.ong-do', v).onclick = function () { if (noi_.textContent) i++; noi_.textContent = LOI[i % LOI.length]; sen(); };

      function sen() {
        if (it) return; var s = new Image(); s.src = GOC + 'tranh/trang-chu/tim.svg'; s.alt = ''; s.className = 'sen-bay'; s.style.setProperty('--le', Math.round(Math.random() * 90 - 45) + 'px'); s.style.setProperty('--ng', Math.round(Math.random() * 60 - 30) + 'deg');
        $('.lg-nguoi', v).appendChild(s); setTimeout(function () { s.remove(); }, 3500);
      }
      setInterval(function () { if (o.classList.contains('song') && !d.hidden) sen(); }, 2600);
      var tr = $('.trong', v); tr.onclick = function () { tr.classList.remove('go'); void tr.offsetWidth; tr.classList.add('go'); [0, 280, 560].forEach(function (t, j) { setTimeout(function () { go(j === 2 ? 120 : 150, .5, .8); }, t); }); setTimeout(function () { tr.classList.remove('go'); }, 1600); };
    })();

    /* ---- 2. Ông Đồ Nghiên kể chuyện ---- */
    (function () {
      var goc = $('.ds-bai'); if (!goc) return;
      var m = goc.closest('.muc'), pt = $('.phan-trang', m), BUOC = 6, DAU = 9, loc = '', bai = [], tong = 0, luot = 0, nghe = doc('xn-da-nghe');
      function the(b, i, j) {
        var c = choCua(b), dau = i === 0, a = anh(b, dau), k = khiNao(b.ngay), p = b.u.replace(/^https?:\/\/[^/]+|[?#].*$/g, ''), roi = nghe.indexOf(p) >= 0;
        return '<article class="truyen' + (dau ? ' dang-ke' : '') + (roi ? ' nghe-roi' : '') + ' moi-in" style="--j:' + j + '">' + (dau ? '' : '<div class="tr-to">') +
          '<span class="tr-tranh">' + (a ? '<img class="tr-anh" alt="" loading="lazy" decoding="async" width="480" height="270" src="' + an(a) + '">' : '') + '</span><div class="tr-chu"><h3><a href="' + an(b.u) + '">' + an(b.t) + '</a></h3>' +
          (dau && b.mo ? '<p class="tr-mo">' + an(b.mo.length > 170 ? b.mo.slice(0, 170).replace(/\s+\S*$/, '') + '…' : b.mo) + '</p>' : '') + '<p class="tr-noi">' + (c ? '<b>' + c[2] + '</b>' : '') + (roi ? '<span>Bạn nghe rồi</span>' : k ? '<span>' + k + '</span>' : '') + '</p>' +
          (dau ? '<img class="tr-ong" alt="" loading="lazy" src="' + GOC + 'cu-do/cu-do-goi-video.svg">' : '') + '</div>' + (dau ? '' : '</div>') + '</article>';
      }
      $$('article', goc).forEach(function (a) { var l = $('h3 a', a), p = $('p', a), n = $('.nhan-bai', a); bai.push({ t: l.textContent, u: l.getAttribute('href'), mo: p ? p.textContent : '', nhan: n ? n.textContent.split('|') : [], anh: (a.dataset.anh || '').replace(/(\/bai-viet\/)([\w-]+\.webp)$/, '$1nho/$2') }); });

      m.classList.add('ke-chuyen');
      var dau = d.createElement('div'); dau.className = 'kc-dau'; dau.innerHTML = '<div><h2>Ông Đồ Nghiên kể chuyện</h2><p>Chuyện nếp nhà, món ăn, hội làng. Chọn một nơi trong làng để nghe chuyện ở đó.</p></div>' + nut + '" data-xin>Xin ông một chuyện bất kỳ</button>';
      $('h2', m).replaceWith(dau);
      var hang = d.createElement('div'); hang.className = 'kc-loc'; hang.setAttribute('role', 'group'); hang.setAttribute('aria-label', 'Lọc chuyện theo nơi trong làng');
      hang.innerHTML = '<button type="button" data-n="" aria-pressed="true">Mới kể</button>' + CHO.map(function (c) { return '<button type="button" data-n="' + c[0] + '" aria-pressed="false"><img alt="" loading="lazy" src="' + GOC + 'tranh/canh/' + c[3] + '.svg">' + c[0] + '</button>'; }).join('');
      goc.before(hang); goc.className = 'kc-ds'; goc.setAttribute('aria-live', 'polite');
      var cuoi = d.createElement('div'); cuoi.className = 'kc-cuoi'; cuoi.innerHTML = nut + ' chinh" data-tiep>Kể tiếp</button><a class="nut" href="/search">Tất cả chuyện</a>'; if (pt) pt.replaceWith(cuoi); else m.appendChild(cuoi);
      if (innerWidth < 760) cuoi.appendChild($('[data-xin]', dau));
      var tiep = $('[data-tiep]', cuoi);
      function ve(tu) {
        var h = bai.slice(tu).map(function (b, i) { return the(b, tu + i, i); }).join(''); if (tu) goc.insertAdjacentHTML('beforeend', h); else goc.innerHTML = h || '<p class="kc-trong">Chuyện ở nơi này ông đang soạn. Bạn ghé nơi khác trước nhé.</p>';
        tiep.hidden = tong && bai.length >= tong; goc.removeAttribute('aria-busy');
        $$('.tr-anh', goc).forEach(function (i) { i.onerror = function () { i.remove(); }; });
      }
      function goi(tu, so_) {
        var l = ++luot; goc.setAttribute('aria-busy', 'true');
        lay(loc, tu, so_, function (ds, t) { if (l !== luot) return; tong = t; bai = tu ? bai.concat(ds) : ds; ve(tu); }, function () { if (l !== luot) return; goc.removeAttribute('aria-busy'); if (loc) location.href = '/search/label/' + encodeURIComponent(loc); else if (tu) location.href = '/search'; });
      }
      ve(0); motLan(m, function () { if (!loc && bai.length < DAU) goi(0, DAU); });
      hang.onclick = function (e) { var b = e.target.closest('button'); if (!b) return; loc = b.dataset.n; $$('button', hang).forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: it ? 'auto' : 'smooth' }); goi(0, DAU); };
      tiep.onclick = function () { goi(bai.length, innerWidth >= 1152 ? 8 : BUOC); };
      $('[data-xin]', m).onclick = function () {
        var b = this; b.disabled = true;
        lay('', 0, 1, function (x, t) { lay('', Math.floor(Math.random() * t), 1, function (ds) { b.disabled = false; if (!ds[0]) return; var c = $('.truyen', goc), h = the(ds[0], 0, 0); if (c) c.outerHTML = h; else goc.innerHTML = h; bai[0] = ds[0]; c = $('.truyen', goc); go(170, .14, .25); c.scrollIntoView({ block: 'center', behavior: it ? 'auto' : 'smooth' }); }, function () { b.disabled = false; }); }, function () { b.disabled = false; });
      };
    })();

    /* ---- 3. Đường làng: cuộn tới đâu ông Đồ đi tới đó ---- */
    (function () {
      var o = $('.dl-canh'); if (!o) return;
      var c = $('.dl-cuon', o), a = $$('.dl-dai a', o), ong = $('.dl-ong', o), loi = $('.dl-loi', o), cu = -1, truoc = 0, nghi, cho = 0;
      function dat() {
        cho = 0; var het = c.scrollWidth - c.clientWidth, w = a[0].offsetWidth, p = het > 0 ? c.scrollLeft / het : 0, x = w * .5 + p * w * (a.length - 1) - c.scrollLeft, i = Math.round(p * (a.length - 1));
        ong.style.setProperty('--ox', x.toFixed(1)); ong.classList.toggle('phai', x > c.clientWidth * .5);
        if (i !== cu) { cu = i; a.forEach(function (e, j) { e.classList.toggle('den', j === i); }); loi.textContent = a[i].dataset.loi; }
      }
      c.addEventListener('scroll', function () {
        if (!cho) cho = requestAnimationFrame(dat); var s = c.scrollLeft; if (Math.abs(s - truoc) > 1) { ong.classList.toggle('lui', s < truoc); ong.classList.add('di'); } truoc = s;
        clearTimeout(nghi); nghi = setTimeout(function () { ong.classList.remove('di'); }, 160);
      }, { passive: true });
      function toi(i) { i = Math.max(0, Math.min(a.length - 1, i)); c.scrollTo({ left: (c.scrollWidth - c.clientWidth) * i / (a.length - 1), behavior: it ? 'auto' : 'smooth' }); }
      $$('[data-di]').forEach(function (b) { b.onclick = function () { toi(cu + +b.dataset.di); }; });
      a.forEach(function (e, i) { e.addEventListener('focus', function () { if (e.matches(':focus-visible')) toi(i); }); });
      /* Kéo bằng chuột */
      var k = null; c.addEventListener('pointerdown', function (e) { if (e.pointerType === 'mouse' && !e.button) k = { x: e.clientX, s: c.scrollLeft, r: 0 }; });
      window.addEventListener('pointermove', function (e) { if (!k) return; var dx = e.clientX - k.x; if (Math.abs(dx) > 5) { k.r = 1; c.classList.add('keo'); } if (k.r) c.scrollLeft = k.s - dx; });
      window.addEventListener('pointerup', function () { if (k) { k = null; setTimeout(function () { c.classList.remove('keo'); }, 30); } });
      c.addEventListener('dragstart', function (e) { e.preventDefault(); });
      window.addEventListener('resize', dat); dat();
    })();
  }


  /* ===== Ứng dụng Lịch Xưa (app.lichxua.com) =====
     manHinh(): trên web, nút "Cài ứng dụng Lịch Xưa" cuối thẻ của ông đồ góc phải (doc-bai.js dựng thẻ trước).
     Trình duyệt có navigator.install (Chrome, Edge trên máy tính từ bản 158) thì bấm là hỏi cài ngay, không mở trang ứng dụng. Chưa có thì bấm hiện cách cài. caiApp(): nút Cài vào máy trong chính ứng dụng.
     Tệp cài cũ của từng trang (cong-cu/cai-dat.mjs) vẫn giữ trong <head> để icon khách đã thêm từ trước chạy tiếp. */
  var UD = 'https://app.lichxua.com';
  function mayGi() {
    var ua = navigator.userAgent, ip = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
    return { ip: ip, an: /Android/.test(ua), trongApp: /FBAN|FBAV|FB_IAB|Instagram|Zalo|TikTok|musical_ly|Bytedance|\bLine\//i.test(ua), cao: /Firefox/.test(ua) && !/Android/.test(ua) && !ip, safari: /Macintosh/.test(ua) && !ip && !/Chrome|Firefox/.test(ua) };
  }
  function daCai() {
    function mo(kieu) { return window.matchMedia && matchMedia('(display-mode:' + kieu + ')').matches; }
    var co = navigator.standalone || mo('standalone') || mo('minimal-ui') || mo('fullscreen'); if (co) d.documentElement.classList.add('da-cai'); return co;
  }
  /* Các bước cài khi đã đứng trong ứng dụng, theo từng máy */
  function buocCai() {
    var m = mayGi(), CHIA = '<svg class="mh-hinh" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V3M8 7l4-4 4 4M7 10H5v11h14V10h-2"/></svg>', CHAM = '<svg class="mh-hinh" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5h.01M12 12h.01M12 19h.01"/></svg>';
    if (m.ip) return ['Bấm nút <b>Chia sẻ</b> ' + CHIA + ', không thấy thì bấm <b>•••</b> trước', 'Chọn <b>Thêm vào MH chính</b>, rồi bấm <b>Thêm</b>'];
    if (m.safari) return ['Trên thanh menu, bấm <b>Tệp</b>', 'Chọn <b>Thêm vào Dock</b>, rồi bấm <b>Thêm</b>'];
    if (m.cao) return ['Firefox trên máy tính chưa cài được. Bạn mở trang này bằng Chrome, Edge hoặc Cốc Cốc'];
    if (m.an) return ['Bấm dấu ba chấm ' + CHAM + ' ở góc trình duyệt', 'Chọn <b>Cài đặt ứng dụng</b> hoặc <b>Thêm vào màn hình chính</b>'];
    return ['Bấm biểu tượng cài đặt ở cuối thanh địa chỉ, hoặc dấu ba chấm ' + CHAM + ' ở góc trình duyệt', 'Chọn <b>Cài đặt</b>. Đã cài rồi thì chọn <b>Mở trong ứng dụng</b>'];
  }
  function cacBuoc(l) { return '<ol>' + l.map(function (x) { return '<li>' + x + '.</li>'; }).join('') + '</ol>'; }

  function manHinh() {
    var man = $('link[rel="manifest"]'), the = $('.nn-do');
    window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); }); // không để trình duyệt mời cài riêng từng trang
    if (daCai() || !the) return;
    var slug = (/([\w-]+)\.webmanifest/.exec(man ? man.getAttribute('href') : '') || [])[1] || 'trang-chu', link = UD + (slug === 'trang-chu' || slug === 'xin-chu-ong-do' ? '/' : '/p/' + slug + '.html'), m = mayGi();
    function dem(viec) { if (window.gtag) gtag('event', 'ung_dung', { viec: viec, cong_cu: slug }); }
    var o = d.createElement('details'); o.className = 'mh-gon'; o.innerHTML = '<summary><img src="' + GOC + 'cai/trang-chu-180.png" alt="" width="28" height="28" loading="lazy"><span>Cài ứng dụng Lịch Xưa</span></summary>'; the.appendChild(o);
    var mo = '<a href="' + link + '" target="_blank" rel="noopener">Mở ứng dụng</a>', b = d.createElement('section'); b.className = 'mh-cach';
    b.innerHTML = '<p>Mở cửa sổ riêng, không có mạng vẫn xem được.</p>' + (m.trongApp ? cacBuoc([nut + ' mh-chep">Chép link ứng dụng</button>', 'Mở <b>' + (m.ip ? 'Safari' : 'Chrome') + '</b>, dán vào thanh địa chỉ']) : cacBuoc([mo].concat(m.ip || m.safari || m.cao ? buocCai() : ['Bấm <b>Cài vào máy</b> ở góc trên'])));
    o.appendChild(b); o.addEventListener('toggle', function () { if (o.open) { the.scrollTop = the.scrollHeight; dem('xem_cach'); } });
    var c = $('.mh-chep', b), a = $('a', b); if (c) c.onclick = function () { chep(c, link); dem('chep_link'); }; if (a) a.addEventListener('click', function () { dem('mo_ung_dung'); });
    if (!navigator.install || m.trongApp) return;
    var cai = d.createElement('button'); cai.type = 'button'; cai.className = 'mh-cai'; cai.innerHTML = $('summary', o).innerHTML; o.hidden = true; the.appendChild(cai);
    function chiCach() { cai.remove(); o.hidden = false; o.open = true; } // không cài thẳng được thì trở về cách cũ
    cai.onclick = function () {
      dem('bam_cai'); cai.disabled = true;
      navigator.install({ manifest: UD + '/app.webmanifest' }).then(function () { dem('da_cai'); $('span', cai).textContent = 'Đã cài, mở từ icon trên máy'; }, function (e) {
        cai.disabled = false; if (e.name !== 'AbortError') return chiCach();
        /* Bấm Hủy thì thôi. Đã chặn quyền cài của trang này thì bấm lại cũng không hỏi nữa nên chỉ cách khác. */
        navigator.permissions.query({ name: 'web-app-installation' }).then(function (q) { if (q.state === 'denied') chiCach(); }).catch(function () {});
      });
    };
  }

  /* Trong ứng dụng: trình duyệt cho cài thì bấm là hỏi ngay, không thì chỉ cách làm */
  function caiApp() {
    var b = $('.ud-cai'), o = $('.ud-cach'), cho = null; if (!b || daCai()) return;
    window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); cho = e; o.hidden = true; b.setAttribute('aria-expanded', false); });
    window.addEventListener('appinstalled', function () { d.documentElement.classList.add('da-cai'); o.hidden = true; });
    b.onclick = function () {
      if (cho) { var p = cho; cho = null; p.prompt(); return; }
      if (!o.innerHTML) o.innerHTML = cacBuoc(buocCai()); o.hidden = !o.hidden; b.setAttribute('aria-expanded', !o.hidden);
    };
  }
  /* ===== Đọc bài: mục lục, cột bên theo bài, nút nhanh tới các kênh, hộp mời theo dõi giữa bài (nguon/doc-bai.css) =====
     Ghép vào giao-dien.js ở dấu CONG_CU_THEM. Nội dung bài trên Blogger không phải sửa; không có đoạn này thì bài vẫn đọc bình thường. */
  /* Đường gửi tin về bot (bot-telegram/bao-loi.js), dùng cho form Báo lỗi. Mỗi lần gửi cần một phiếu: xin lúc mở form, dùng một lần,
     bot chỉ nhận phiếu cũ hơn 3 giây nên người gửi quá nhanh thì chờ thêm chút; phiếu hỏng thì tự xin lại một lần. */
  function duongGui(duong) {
    var phieu = null, khoa = '';
    function goi(u, o) {
      var hen = window.AbortController && new AbortController(), cho = setTimeout(function () { if (hen) hen.abort(); }, 15000); o = o || {}; if (hen) o.signal = hen.signal;
      return fetch('https://lichxua-bot.phudigital.workers.dev' + u, o).then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok) throw { ma: r.status, loi: j.loi }; return j; }); }).then(function (j) { clearTimeout(cho); return j; }, function (e) { clearTimeout(cho); throw e; });
    }
    function xin() { return phieu = goi('/phieu').then(function (j) { khoa = j.khoa || ''; return { ma: j.phieu, luc: Date.now() }; }).catch(function (e) { phieu = null; throw e; }); }
    function gui(t, con) {
      return (phieu || xin()).then(function (x) {
        var tuoi = Date.now() - x.luc; phieu = null; if (tuoi > 6e6) throw { loi: 'phieu' };
        return new Promise(function (r) { setTimeout(r, Math.max(0, 3500 - tuoi)); }).then(function () { t.phieu = x.ma; return goi(duong, { method: 'POST', body: JSON.stringify(t) }); });
      }).catch(function (e) { if (e && e.loi === 'phieu' && con) return gui(t, 0); throw e; });
    }
    return { mo: function () { return (phieu || xin()).then(function () { return khoa; }, function () { return ''; }); }, gui: function (t) { return gui(t, 1); } };
  }
  function loiGui(e) { return { nhieu: 'Hôm nay ông nhận hơi nhiều tin rồi. Bạn gửi lại sau một giờ nhé.', link: 'Tin có nhiều link quá. Bạn bớt còn một hai link rồi gửi lại nhé.', ngan: 'Bạn ghi rõ thêm một chút giúp ông nhé.' }[e && e.loi]; }
  /* Báo lỗi: chữ nhỏ dưới chân ông đồ mở form, gửi tới bot Telegram (bot-telegram/bao-loi.js), bot nhắn vào nhóm Telegram.
     Gửi kèm địa chỉ trang và loại máy; không gửi phần sau dấu # vì chỗ đó có thể là ngày sinh, số điện thoại người ta vừa tra. */
  function baoLoi() {
    var bang = $('.bl-bang');
    if (!bang) {
      bang = d.createElement('dialog'); bang.className = 'mh-bang bl-bang'; bang.setAttribute('aria-labelledby', 'bl-tua'); d.body.appendChild(bang);
      bang.innerHTML = '<form class="mh-than"><h2 id="bl-tua">Báo lỗi cho ông Đồ</h2><label for="bl-loi">Trang này sai hoặc hỏng chỗ nào?</label><textarea id="bl-loi" name="loi" rows="4" maxlength="1500" required></textarea>' +
        '<label for="bl-lien">Zalo hoặc email <span>(nếu bạn muốn được trả lời)</span></label><input id="bl-lien" name="lien" maxlength="120" autocomplete="off"><input class="bl-bay" name="web" tabindex="-1" autocomplete="off" aria-hidden="true">' +
        '<p class="bl-ghi">Gửi kèm địa chỉ trang đang mở và loại máy để dễ tìm lỗi.</p><p class="bl-kq" role="status"></p><div class="hang">' + nut + ' bl-dong">Đóng</button><button type="submit" class="nut chinh bl-gui">Gửi báo lỗi</button></div></form>' +
        '<div class="mh-than bl-xong" hidden><h2 tabindex="-1">Đã gửi, cảm ơn bạn!</h2><p>Ông Đồ đã nhận được và sẽ xem lại chỗ này.</p><div class="hang">' + nut + ' chinh bl-dong">Đóng</button></div></div>';
      var f = $('form', bang), xong = $('.bl-xong', bang), kq = $('.bl-kq', bang), gui = $('.bl-gui', bang), o = f.elements; bang.duong = duongGui('/bao-loi');
      $$('.bl-dong', bang).forEach(function (b) { b.onclick = function () { bang.close(); }; });
      bang.addEventListener('close', function () { if (!xong.hidden) { xong.hidden = true; f.hidden = false; o.loi.value = ''; } kq.textContent = ''; });
      f.addEventListener('submit', function (e) {
        e.preventDefault(); if (gui.disabled) return; if (o.loi.value.trim().length < 5) { kq.textContent = 'Bạn ghi rõ thêm một chút giúp ông nhé.'; return o.loi.focus(); }
        var q = new URLSearchParams(location.search); Array.from(q.keys()).forEach(function (k) { if (/^(utm_|fbclid|gclid|m$)/.test(k)) q.delete(k); }); q = q.toString();
        var may = /\(([^)]*)\)/.exec(navigator.userAgent), tr = /(Edg|OPR|SamsungBrowser|coc_coc_browser|Zalo|FBAV|Firefox|FxiOS|CriOS|Chrome|Version)[/ ]([\d.]+)/.exec(navigator.userAgent);
        gui.disabled = true; gui.textContent = 'Đang gửi…'; kq.textContent = '';
        bang.duong.gui({ loi: o.loi.value, lien: o.lien.value, web: o.web.value, trang: location.pathname + (q ? '?' + q : ''), ten: d.title.replace(/ \| Lịch Xưa$/, ''), may: [may && may[1], tr && tr[1].replace('Version', 'Safari') + ' ' + tr[2], 'màn ' + innerWidth + '×' + innerHeight].filter(Boolean).join(' · ') })
          .then(function () { f.hidden = true; xong.hidden = false; $('h2', xong).focus(); if (window.gtag) gtag('event', 'bao_loi'); })
          .catch(function (m) { kq.innerHTML = loiGui(m) || 'Chưa gửi được. Bạn thử lại, hoặc nhắn qua <a href="/p/lien-he.html" target="_blank">trang Liên hệ</a>. Chữ bạn viết vẫn còn đây.'; })
          .then(function () { gui.disabled = false; gui.textContent = 'Gửi báo lỗi'; });
      });
    }
    bang.duong.mo(); if (bang.showModal) bang.showModal(); else bang.setAttribute('open', '');
  }
  /* Thư tuần: ô ghi email ở chân trang và cuối bài, gửi tới bot-telegram/ban-tin.js, bot ghi vào SendFox. Không có máy chủ thì chỉ báo lỗi, trang vẫn chạy. */
  /* Turnstile của Cloudflare: chỉ tải khi bot gửi kèm khoá ở /phieu, tức là chủ web đã bật. Người thật thường không thấy gì. */
  var tsTai = null;
  function taiTs() {
    return tsTai = tsTai || new Promise(function (r, hong) {
      var s = d.createElement('script'); s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'; s.async = true;
      s.onload = function () { window.turnstile ? turnstile.ready(function () { r(window.turnstile); }) : hong({ loi: 'nguoi' }); }; s.onerror = function () { tsTai = null; hong({ loi: 'nguoi' }); }; d.head.appendChild(s);
    });
  }
  function nguoiThat(cho) { // trả về { ma(khoa): lời hứa có mã, lai(): xin mã mới sau mỗi lần gửi }
    var id = null, ma = '', doi = null;
    function dung(khoa) {
      return taiTs().then(function (T) {
        if (id === null) id = T.render(cho, { sitekey: khoa, action: 'ban_tin', language: 'vi', appearance: 'interaction-only', callback: function (x) { ma = x; if (doi) doi(x); }, 'expired-callback': function () { ma = ''; }, 'error-callback': function () { ma = ''; return true; } });
      });
    }
    return {
      dung: dung,
      ma: function (khoa) { return !khoa ? Promise.resolve('') : dung(khoa).then(function () { return ma || new Promise(function (r, hong) { var h = setTimeout(function () { hong({ loi: 'nguoi' }); }, 30000); doi = function (x) { clearTimeout(h); doi = null; r(x); }; }); }); },
      lai: function () { ma = ''; if (id !== null) turnstile.reset(id); }
    };
  }
  function oThu(cho, xongThi) {
    var o = d.createElement('form'), id = 'thu-' + cho, tay = 0; o.className = 'o-thu thu-' + cho; o.noValidate = true;
    o.innerHTML = '<label for="' + id + '"><b>Nhận thư tuần của ông Đồ</b><span>Tối Chủ nhật có ngày tốt, rằm, mùng 1 của tuần tới.</span></label><div><input id="' + id + '" name="thu" type="email" inputmode="email" autocomplete="email" maxlength="120" placeholder="Email của bạn" required><button type="submit">Nhận thư</button></div><p class="ot-ts"></p>' +
      '<input class="ot-bay" name="web" tabindex="-1" autocomplete="off" aria-hidden="true"><p class="ot-kq" role="status">Muốn thôi thì bấm huỷ ở cuối thư. <a href="' + (($('.ao-giua nav a[href*="bao-mat"]') || {}).href || '/p/chinh-sach-bao-mat.html') + '">Bảo mật</a></p>';
    var duong = duongGui('/ban-tin'), e = o.elements, kq = $('.ot-kq', o), nutGui = $('button', o), ts = nguoiThat($('.ot-ts', o));
    ['pointerdown', 'keydown', 'input'].forEach(function (k) { o.addEventListener(k, function (ev) { if (ev.isTrusted) tay = 1; }); }); // tool điền thẳng bằng mã thì không có dấu này
    e.thu.addEventListener('focus', function () { duong.mo().then(function (k) { if (k) ts.dung(k).catch(function () {}); }); });
    o.addEventListener('submit', function (ev) {
      ev.preventDefault(); if (nutGui.disabled) return; var thu = e.thu.value.trim(); if (!/^[^\s@,;<>]+@[^\s@,;<>]+\.[a-z]{2,}$/i.test(thu)) { kq.textContent = 'Bạn xem lại địa chỉ email giúp ông nhé.'; return e.thu.focus(); }
      nutGui.disabled = true; nutGui.textContent = 'Đang ghi…'; kq.textContent = '';
      duong.mo().then(ts.ma).then(function (m) { return duong.gui({ thu: thu, web: e.web.value, nguoi: tay, ts: m }); }).then(function () {
        var gm = /@(gmail|googlemail)\.com$/i.test(thu);
        o.classList.add('xong'); kq.innerHTML = '<b>Còn một bước nữa.</b> Bạn mở hộp thư, bấm nút xác nhận trong thư vừa gửi tới. Thư có thể viết bằng tiếng Anh, do SendFox gửi giúp ông. Chưa thấy thì tìm trong mục Thư rác.' + (gm ? ' <a href="https://mail.google.com/" target="_blank" rel="noopener">Mở Gmail</a>' : '');
        try { localStorage.setItem('xn-thu', '1'); } catch (x) {} if (window.gtag) gtag('event', 'nhan_thu', { cho: cho }); if (xongThi) xongThi();
      }).catch(function (m) { kq.textContent = { nhieu: 'Hôm nay ông ghi hơi nhiều rồi. Bạn thử lại sau một giờ nhé.', thu: 'Bạn xem lại địa chỉ email giúp ông nhé.', tam: 'Ông không gửi được tới hộp thư dùng một lần. Bạn ghi email hay dùng nhé.', nguoi: 'Chưa kiểm được bạn là người thật. Bạn tải lại trang rồi thử lần nữa nhé.' }[m && m.loi] || 'Chưa ghi được. Bạn thử lại sau ít phút nhé.'; })
        .then(function () { ts.lai(); nutGui.disabled = false; nutGui.textContent = 'Nhận thư'; });
    });
    return o;
  }
  function nhanThu() {
    var B = d.body.classList, chan = $('.ao-giua .mxh'), chiaO = $('.chia'), da = 0, khan = $('#than-bai .khan'); if (/lien-he/.test(location.pathname)) return; try { da = localStorage.getItem('xn-thu'); } catch (e) {}
    if (chan) chan.insertAdjacentElement('afterend', oThu('chan'));
    if (!da && chiaO && B.contains('trang-bai') && !khan) chiaO.insertAdjacentElement('afterend', oThu('bai'));
    if (!da && !khan && (B.contains('trang-bai') || location.pathname === '/')) moiThu();
  }
  /* Lời mời tự hiện, chỉ ở bài viết và trang chủ: người đọc đã ở lại 35 giây và đi quá nửa trang mới hiện, không che màn hình, không giành con trỏ.
     Đóng thì nghỉ 30 ngày; đã đăng ký thì thôi hẳn. Không hiện khi đang gõ, đang mở bảng khác hoặc ô thư trong trang đã ở trước mắt. */
  function moiThu() {
    var nghi = 0; try { nghi = +localStorage.getItem('xn-thu-nghi') || 0; } catch (e) {} if (Date.now() < nghi) return;
    var dau = Date.now(), cho = setInterval(xet, 2000);
    function thay(o) { var r = o.getBoundingClientRect(); return r.width && r.top < innerHeight && r.bottom > 0; }
    function xet() {
      var c = d.documentElement; if (d.hidden || Date.now() - dau < 35000 || (scrollY + innerHeight) / c.scrollHeight < .5) return;
      if (/^(INPUT|TEXTAREA|SELECT)$/.test((d.activeElement || {}).tagName) || $('dialog[open],.mh-moi,.ml-the:not([hidden]),.dieu-huong.mo,.nn-do:not([hidden]),.nn-bang:not([hidden])') || $$('.o-thu,.moi-theo').some(thay)) return;
      clearInterval(cho); hien();
    }
    function hien() {
      var m = d.createElement('aside'); m.className = 'moi-thu'; m.setAttribute('aria-label', 'Nhận thư tuần');
      function dong() { try { localStorage.setItem('xn-thu-nghi', Date.now() + 30 * 864e5); } catch (e) {} m.remove(); d.removeEventListener('keydown', phim); }
      function phim(e) { if (e.key === 'Escape') dong(); }
      m.innerHTML = '<img alt="" src="' + GOC + 'tranh/canh/ong-do-noi.svg" width="72" height="84" decoding="async"><button type="button" class="mt-dong" aria-label="Đóng lời mời">×</button>';
      m.appendChild(oThu('moi')); $('.mt-dong', m).onclick = dong; d.addEventListener('keydown', phim); d.body.appendChild(m); if (window.gtag) gtag('event', 'moi_thu');
    }
  }
  /* Bảng Danh mục trên điện thoại: thêm hình khắc trước tên mục, thêm lối Hôm nay cho đủ tám ô, đánh dấu trang đang xem */
  function bangMuc() {
    var nv = $('.dieu-huong'); if (!nv) return;
    var ve = d.createElement('a'); ve.href = '/'; ve.className = 'dh-nay'; ve.textContent = 'Hôm nay'; nv.insertBefore(ve, nv.firstChild);
    var HINH = [['lich-thang', 'lich-thang'], ['doi-ngay', 'doi-ngay'], ['xem-ngay-tot', 'ngay-tot'], ['van-khan', 'van-khan'], ['cong-cu', 'cong-cu'], ['tet-', 'banh-chung']];
    $$('a', nv).forEach(function (a) {
      var h = a === ve ? 'lich-hom-nay' : (HINH.filter(function (x) { return a.pathname.indexOf('/p/' + x[0]) === 0; })[0] || ['', 'chuyen-lang'])[1];
      a.insertAdjacentHTML('afterbegin', '<img alt="" src="' + GOC + 'tranh/icon/' + h + '.svg" width="48" height="48" loading="lazy" decoding="async">');
      if (a.pathname === location.pathname) a.setAttribute('aria-current', 'page');
    });
  }
  function docBai() {
    var B = d.body.classList, laBai = B.contains('trang-bai'), laTrang = B.contains('trang-tinh'), than = $('#than-bai'), cot = $('.co-cot'), ben = $('.cot-ben'), slug = location.pathname.replace(/.*\/|\.html$/g, '');
    var KENH = {
      yt: ['YouTube', 'youtube', 'https://www.youtube.com/@LichXua?sub_confirmation=1', 'Đăng ký kênh'],
      fb: ['Facebook', 'facebook', 'https://www.facebook.com/LichXua/', 'Theo dõi trang'],
      tt: ['TikTok', 'tiktok', 'https://www.tiktok.com/@lichxua', 'Theo dõi'],
      bot: ['Bot tra lịch', 'bot', 'https://t.me/lichxua_bot', 'Mở bot'],
      tg: ['Kênh Telegram', 'telegram', 'https://t.me/lichxua', 'Vào kênh'],
      ig: ['Instagram', 'instagram', 'https://www.instagram.com/lichxua/', 'Theo dõi'],
      th: ['Threads', 'threads', 'https://www.threads.com/@lichxua', 'Theo dõi'],
      gg: ['Đánh giá Google', 'danh-gia', 'https://g.page/r/CY6WSSNwnFKdEBI/review', 'Viết đánh giá']
    };
    var THU = ['yt', 'fb', 'tt', 'bot', 'tg', 'ig', 'th', 'gg'];
    function hinh(t, c) { return '<img alt="" src="' + GOC + 'tranh/kenh/' + t + '.svg" width="' + c + '" height="' + c + '" loading="lazy" decoding="async">'; }
    function lk(k, lop, trong_, cho) { return '<a class="' + lop + '" href="' + KENH[k][2] + '" target="_blank" rel="' + (k === 'gg' ? '' : 'me ') + 'noopener"' + (/moi-nut/.test(lop) ? ' aria-label="' + KENH[k][3] + ', ' + KENH[k][0] + '"' : '') + ' data-kenh="' + k + '" data-cho="' + cho + '">' + trong_ + '</a>'; }
    /* Kênh đã bấm thì lần sau nhường chỗ cho kênh khác (chỉ nhớ trên máy người đọc) */
    var da = []; try { da = JSON.parse(localStorage.getItem('xn-theo')) || []; } catch (e) {}
    d.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[data-kenh]'); if (!a) return;
      if (da.indexOf(a.dataset.kenh) < 0) { da.push(a.dataset.kenh); try { localStorage.setItem('xn-theo', JSON.stringify(da)); } catch (x) {} }
      if (window.gtag) gtag('event', a.dataset.kenh === 'gg' ? 'danh_gia' : 'theo_doi', { kenh: KENH[a.dataset.kenh][0], cho: a.dataset.cho });
    });

    /* ---- Các mục trong bài ---- */
    var muc = than ? $$('#than-bai>h2').filter(function (h) { return h.textContent.trim() && h.offsetParent; }) : [];
    muc.forEach(function (h, i) { if (!h.id) h.id = 'muc-' + (i + 1); });
    function danhSachMuc() { var o = d.createElement('ol'); muc.forEach(function (h) { var l = d.createElement('li'), a = d.createElement('a'); a.href = '#' + h.id; a.textContent = h.textContent.trim(); l.appendChild(a); o.appendChild(l); }); return o; }
    var coMuc = muc.length >= 4, dsMuc = [];
    if (laBai && coMuc && !$('.kb-muc-luc', than)) {
      var trong_ = d.createElement('nav'); trong_.className = 'kb kb-muc-luc'; trong_.setAttribute('aria-label', 'Mục lục'); trong_.innerHTML = '<p class="kb-ten">Trong bài này</p>'; trong_.appendChild(danhSachMuc()); than.insertBefore(trong_, muc[0]);
    }

    /* ---- Cột bên: tờ lịch hôm nay, sắp tới, đọc nhiều, quanh làng; dưới cùng là đồ nghề hợp nhóm bài và chuyện kèm tranh, hai khối này đi theo người đọc tới hết bài.
       Trang giới thiệu, điều khoản…: theme đã gắn lớp khong-cot (theme/khung.xml) nên không có cột. ---- */
    var DO = {
      'xem-ngay-tot': ['ngay-tot', 'Xem ngày tốt'], 'ngay-hop-tuoi': ['hop-ngay', 'Ngày hợp tuổi'], 'doi-ngay-am-duong': ['doi-ngay', 'Đổi ngày âm dương'], 'gio-hoang-dao-hom-nay': ['gio-tot', 'Giờ hoàng đạo'], 'lich-thang': ['lich-thang', 'Lịch tháng'],
      'tra-nam-sinh': ['nam-sinh', 'Tra năm sinh'], 'xem-tuoi-hop-nhau': ['hop-tuoi', 'Tuổi hợp nhau'], 'sao-han-2027': ['sao-han', 'Sao hạn 2027'], 'thuoc-lo-ban': ['thuoc-lo-ban', 'Thước Lỗ Ban'], 'huong-nha-theo-tuoi': ['huong-nha', 'Hướng nhà'],
      'tinh-ngay-gio': ['ngay-gio', 'Tính ngày giỗ'], 'van-khan': ['van-khan', 'Văn khấn'], 'dem-nguoc': ['dem-nguoc', 'Đếm ngược'], 'tet-2027': ['dem-tet', 'Tết 2027'], 'xong-dat-2027': ['xong-dat', 'Tuổi xông đất'], 'vong-quay-may-man': ['vong-quay', 'Vòng quay may mắn']
    };
    var HOP = {
      khan: ['van-khan', 'tinh-ngay-gio', 'doi-ngay-am-duong', 'gio-hoang-dao-hom-nay'], tet: ['tet-2027', 'xong-dat-2027', 'bot', 'van-khan'], viec: ['xem-ngay-tot', 'ngay-hop-tuoi', 'gio-hoang-dao-hom-nay', 'lich-thang'], le: ['lich-thang', 'doi-ngay-am-duong', 'van-khan', 'dem-nguoc'],
      hoc: ['tra-nam-sinh', 'doi-ngay-am-duong', 'gio-hoang-dao-hom-nay', 'lich-thang'], nep: ['thuoc-lo-ban', 'huong-nha-theo-tuoi', 'xem-ngay-tot', 'tinh-ngay-gio'], hoi: ['vong-quay-may-man', 'bot', 'dem-nguoc', 'lich-thang'], tuoi: ['tra-nam-sinh', 'xem-tuoi-hop-nhau', 'sao-han-2027', 'ngay-hop-tuoi'],
      chung: ['lich-thang', 'xem-ngay-tot', 'bot', 'tra-nam-sinh']
    };
    /* Một ô đồ nghề; 'bot' là ô hỏi thẳng @lichxua_bot */
    function oDo(t, c, cho) { return t === 'bot' ? lk('bot', 'o-bot', hinh('bot', c) + 'Hỏi qua Telegram', cho) : '<a href="/p/' + t + '.html"><img alt="" src="' + GOC + 'tranh/icon/' + DO[t][0] + '.svg" width="' + c + '" height="' + c + '" loading="lazy" decoding="async">' + DO[t][1] + '</a>'; }
    var nhom = laTrang || (cot && cot.querySelector('.nhom-tuoi')) ? (/nhom-(\w+)/.exec((cot && $('.bai', cot) || {}).className) || [])[1] : (window.LANG_DAN || [])[1], khan_ = nhom === 'khan' || !!$('#than-bai .khan');
    if (nhom === 'hoi' && laTrang) nhom = 'chung';
    if (/thuoc-lo|huong-nha|huyen-khong|lap-cuc/.test(slug)) nhom = 'nep'; else if (/bat-tu|la-so|menh-ly|gieo-que/.test(slug)) nhom = 'tuoi';
    var ke = d.createElement('nav'), gon = function () {};
    if (ben && (laBai || laTrang) && !cot.classList.contains('khong-cot')) {
      var di = d.createElement('div'), theo = d.createElement('div'); di.className = 'cb-di'; theo.className = 'cb-theo'; di.appendChild(theo);
      var doNghe = d.createElement('nav'); doNghe.className = 'cb-hop'; doNghe.setAttribute('aria-label', 'Công cụ hợp với bài');
      doNghe.innerHTML = '<p><b>' + (khan_ ? 'Việc cần tra thêm' : laTrang ? 'Đồ nghề dùng kèm' : 'Đồ nghề hợp chuyện này') + '</b></p><div>' + (HOP[nhom] || HOP.chung).filter(function (t) { return t !== slug; }).slice(0, 4).map(function (t) { return oDo(t, 44, 'cot-ben'); }).join('') + '</div>';
      theo.appendChild(doNghe); ke.className = 'cb-ke'; theo.appendChild(ke); ben.appendChild(di);
      /* Cột không được dài hơn bài: bài ngắn thì cất dần từ cuối (quanh làng, chuyện kèm tranh, đọc nhiều, sắp tới); tờ lịch và đồ nghề luôn còn */
      gon = function () {
        var k = [$('.cb-lang', ben), ke, $('.section,.widget.PopularPosts', ben), $('.cb-sap', ben)].filter(Boolean), l; k.forEach(function (x) { x.classList.remove('cat'); });
        if (innerWidth < 900) return;
        l = [$('[data-xn="to-nho"]', ben), doNghe].filter(Boolean).concat(k);
        var cao = $('.bai', cot).offsetHeight, tong = function () { return l.reduce(function (s, x) { return s + (x.offsetHeight ? x.offsetHeight + 32 : 0); }, 0); };
        k.forEach(function (x) { if (tong() > cao) x.classList.add('cat'); });
      };
      gon(); addEventListener('load', gon); var rong_ = innerWidth; addEventListener('resize', function () { if (innerWidth !== rong_) { rong_ = innerWidth; gon(); } });
    }

    /* ---- Nút nhanh. Kênh: icon trần bám mép phải, trên màn hình hẹp thì nép nửa hình vào lề để không che chữ, chạm hay kéo ngược lên thì ló ra.
       Mục lục: một dòng ngang ở góc dưới bên trái. ---- */
    var nut = d.createElement('div'); nut.className = 'nn';
    nut.innerHTML = '<nav class="nn-ray" aria-label="Các kênh của Lịch Xưa">' + Object.keys(KENH).sort(function (a, b) { return THU.indexOf(a) - THU.indexOf(b); }).map(function (k, i) { return lk(k, 'nn-kenh' + (i > 3 ? ' nn-an' : ''), hinh(KENH[k][1], 36) + '<span>' + KENH[k][0] + '</span>', 'nut-nhanh'); }).join('') +
      '<button type="button" class="nn-kenh nn-them" aria-expanded="false" aria-label="Thêm kênh">' + hinh('them', 30) + hinh('khep', 30) + '</button></nav>' +
      (coMuc ? '<button type="button" class="nn-muc" aria-expanded="false" aria-controls="nn-muc">' + hinh('muc-luc', 26) + '<span>Mục lục</span><small></small></button><section class="nn-bang" id="nn-muc" hidden aria-label="Mục lục"><header><b>Mục lục</b><button type="button" class="nn-dong">Đóng</button></header></section>' : '');
    /* Ông đồ ở góc: thẻ tám công cụ, mấy cái đầu hợp với bài đang đọc, còn lại là đồ hay dùng; ô thứ chín là hỏi bot Telegram */
    var doTay = (HOP[nhom] || HOP.chung).concat(['xem-ngay-tot', 'doi-ngay-am-duong', 'tra-nam-sinh', 'van-khan', 'ngay-hop-tuoi', 'xem-tuoi-hop-nhau', 'tinh-ngay-gio', 'thuoc-lo-ban', 'lich-thang', 'gio-hoang-dao-hom-nay']).filter(function (t, i, l) { return t !== slug && t !== 'bot' && l.indexOf(t) === i; }).slice(0, 8).concat('bot');
    nut.insertAdjacentHTML('beforeend', '<button type="button" class="nn-ong" aria-expanded="false" aria-controls="nn-do" aria-label="Chọn công cụ"><img alt="" src="' + GOC + 'tranh/canh/ong-do-noi.svg" width="469" height="574" decoding="async"><span class="nn-loi" aria-hidden="true"></span></button><button type="button" class="nn-bao">Báo lỗi</button><nav class="nn-do" id="nn-do" hidden aria-label="Chọn công cụ"><b>Bạn cần tra gì nào?</b><div>' +
      doTay.map(function (t) { return oDo(t, 50, 'the-cong-cu'); }).join('') + '</div><a class="nn-ca" href="/p/cong-cu.html">Mở cả tủ đồ nghề</a></nav>');
    d.body.appendChild(nut);
    var ong = $('.nn-ong', nut), theDo = $('.nn-do', nut);
    function moDo(v, tra) { if (theDo.hidden === !v) return; theDo.hidden = !v; ong.setAttribute('aria-expanded', v); nut.classList.toggle('do-mo', v); if (v) nut.classList.remove('lanh'); else if (tra) ong.focus(); }
    ong.onclick = function () { moDo(theDo.hidden); }; $('.nn-bao', nut).onclick = function () { moDo(false); baoLoi(); };
    /* Câu ông nói: hiện 4,2 giây, nghỉ 2,8 giây, cùng nhịp với hình ong-do-noi.svg */
    var loi = $('.nn-loi', ong), amNay = XN.sangAm(H.d, H.m, H.y), CAU = ['Bạn cần tra gì?', 'Hôm nay ' + amNay.d + '/' + amNay.m + ' âm', 'Chọn ngày tốt nhé!', 'Xem tuổi hợp không?', 'Tìm bài văn khấn?', 'Chạm vào ông nhé!'], luot = 0;
    function noi() { if (d.hidden) return; loi.textContent = CAU[luot++ % CAU.length]; loi.classList.add('hien'); setTimeout(function () { loi.classList.remove('hien'); }, 4200); }
    noi(); setInterval(noi, 7000);
    var ray = $('.nn-ray', nut), them = $('.nn-them', nut), bm = $('#nn-muc', nut), nutMuc = $('.nn-muc', nut), henNep = 0;
    function moRay(v) { ray.classList.remove('nep'); ray.classList.toggle('mo', v); them.setAttribute('aria-expanded', v); them.setAttribute('aria-label', v ? 'Khép lại' : 'Thêm kênh'); if (!v) lo(2500); }
    function nep() { if (!ray.classList.contains('mo') && !ray.contains(d.activeElement)) ray.classList.add('nep'); }
    function lo(ms) { ray.classList.remove('nep'); clearTimeout(henNep); henNep = setTimeout(nep, ms); }
    lo(3500);
    /* Đang nép thì lần chạm đầu chỉ gọi thanh icon ra, tránh bấm nhầm lúc lướt */
    var dangNep = false; ray.addEventListener('pointerdown', function () { dangNep = ray.classList.contains('nep') && innerWidth < 1240; }, true);
    ray.addEventListener('click', function (e) { if (dangNep) { dangNep = false; e.preventDefault(); e.stopPropagation(); lo(5000); if (d.activeElement) d.activeElement.blur(); } }, true);
    ray.addEventListener('focusin', function (e) { if (e.target.matches(':focus-visible')) lo(5000); });
    them.onclick = function () { moRay(!ray.classList.contains('mo')); them.blur(); };
    function dong(tra) { if (!bm || bm.hidden) return; bm.hidden = true; nutMuc.setAttribute('aria-expanded', 'false'); if (tra) nutMuc.focus(); }
    if (coMuc) {
      bm.appendChild(danhSachMuc()); dsMuc.push(bm); var len = d.createElement('a'); len.className = 'nn-len'; len.href = '#'; len.textContent = 'Lên đầu trang'; len.onclick = function (e) { e.preventDefault(); scrollTo(0, 0); }; bm.appendChild(len);
      nutMuc.onclick = function () { if (!bm.hidden) return dong(); bm.hidden = false; nutMuc.setAttribute('aria-expanded', 'true'); var o = $('[aria-current]', bm); if (o) bm.scrollTop = o.offsetTop - 120; };
      bm.addEventListener('click', function (e) { if (e.target.closest('.nn-dong')) dong(true); else if (e.target.closest('a')) dong(); });
    }
    d.addEventListener('keydown', function (e) { if (e.key === 'Escape') { dong(true); moDo(false, true); if (ray.classList.contains('mo')) moRay(false); } });
    d.addEventListener('pointerdown', function (e) { if (!theDo.contains(e.target) && !ong.contains(e.target)) moDo(false); if (bm && !bm.contains(e.target) && !nutMuc.contains(e.target)) dong(); if (ray.classList.contains('mo') && !ray.contains(e.target)) moRay(false); });

    /* Cuộn: đánh dấu mục đang đọc; kéo xuống thì thanh icon nép vào lề và nút Mục lục lánh đi, dừng tay thì Mục lục trở lại */
    var cu = scrollY, cho_ = 0, hen = 0, chan = $('.chan-trang'), dangO = -1;
    function xet() {
      cho_ = 0; var y = scrollY, di_ = y - cu; if (Math.abs(di_) > 6) { nut.classList.toggle('lanh', di_ > 0 && !(bm && !bm.hidden) && theDo.hidden); if (di_ > 0) nep(); else lo(3500); cu = y; }
      clearTimeout(hen); hen = setTimeout(function () { nut.classList.remove('lanh'); }, 700);
      nut.classList.toggle('het', !!chan && chan.getBoundingClientRect().top < innerHeight * .75);
      if (!dsMuc.length) return;
      var o = -1; muc.forEach(function (h, i) { if (h.getBoundingClientRect().top < innerHeight * .3) o = i; });
      if (o === dangO) return; dangO = o; if (nutMuc) $('small', nutMuc).textContent = o < 0 ? '' : (o + 1) + '/' + muc.length;
      dsMuc.forEach(function (g) { $$('li a', g).forEach(function (a, i) { if (i === o) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current'); a.classList.toggle('qua', i < o); }); });
    }
    addEventListener('scroll', function () { if (!cho_) cho_ = requestAnimationFrame(xet); }, { passive: true }); xet();

    /* ---- Lối đi tiếp: chọn trong feed những chuyện gần với bài đang đọc (cùng danh mục, trùng chữ trong tiêu đề), kèm tranh. Một chuyện xen giữa bài, bốn chuyện ở cuối trang. ---- */
    if (!than) return;
    var so = 0; slug.split('').forEach(function (c) { so = (so * 31 + c.charCodeAt(0)) % 9973; });
    var anToan = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); };
    var nhanBai = (($('.bai-dau .nhan-bai') || {}).textContent || '').split('|')[0].trim() || { khan: 'Văn khấn', tet: 'Tết 2027', viec: 'Xem ngày', le: 'Lễ tết', hoc: 'Kiến thức lịch', tuoi: 'Kiến thức lịch', nep: 'Nếp nhà' }[nhom] || '';
    function chuyenGan(xong) {
      var BO = ' là gì và của cho có các trong ngày năm 2027 2026 cách một những khi nào thế với theo lịch xưa ', tu = function (t) { return t.toLowerCase().split(/[^0-9a-zà-ỹđ]+/).filter(function (w) { return w.length > 1 && BO.indexOf(' ' + w + ' ') < 0; }); };
      var goc = tu(($('.bai h1') || d).textContent || ''), daCo = $$('a', than).map(function (a) { return a.pathname; });
      function lay(nhan) {
        if (window.FEED_THU) return fetch(window.FEED_THU).then(function (r) { return r.json(); }).then(function (l) { return l.filter(function (b) { return !nhan || b.nhan.indexOf(nhan) >= 0; }); });
        return fetch('/feeds/posts/summary' + (nhan ? '/-/' + encodeURIComponent(nhan) : '') + '?alt=json&max-results=60').then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (j) {
          return (j.feed.entry || []).map(function (e) { var u = (e.link || []).filter(function (x) { return x.rel === 'alternate'; })[0], m = /<!--\s*xn:([\w-]+)/.exec((e.summary || e.content || {}).$t || ''); return { t: e.title.$t, u: u ? u.href : '', slug: m && m[1] }; });
        });
      }
      function loc(l) { return l.filter(function (b) { var a = d.createElement('a'); a.href = b.u; return b.slug && b.u && b.slug !== slug && a.pathname !== location.pathname; }).map(function (b, i) {
        var a = d.createElement('a'); a.href = b.u; var c = tu(b.t); b.d = goc.filter(function (w) { return c.indexOf(w) >= 0; }).length * 3 - (daCo.indexOf(a.pathname) >= 0 ? 2 : 0) + ((so + i * 7) % 10) / 10; return b; }).sort(function (a, b) { return b.d - a.d; }); }
      lay(nhanBai).then(function (l) { l = loc(l); if (l.length >= 5 || !nhanBai) return l; return lay('').then(function (m) { return l.concat(loc(m).filter(function (b) { return !l.some(function (x) { return x.slug === b.slug; }); })); }); }).then(xong).catch(function () { xong([]); });
    }
    function anhNho(b) { return '<img alt="" width="480" height="270" loading="lazy" decoding="async" src="' + GOC.replace(/web\/[^/]+\/$/, '') + 'anh/bai-viet/nho/' + b.slug + '.webp">'; }
    var xenBai = d.createElement('aside'), docTiep = d.createElement('section'), baiO = $('.bai', cot) || than.parentNode; xenBai.className = 'xen-bai'; xenBai.setAttribute('aria-label', 'Chuyện gần với bài này'); docTiep.className = 'doc-tiep';
    if (!/lien-he/.test(slug)) baiO.appendChild(docTiep);
    /* Chỉ tải khi người đọc bắt đầu cuộn; ô giữa bài giữ sẵn chỗ nên chữ không nhảy */
    var taiRoi = 0; function tai() {
      if (taiRoi) return; taiRoi = 1; removeEventListener('scroll', tai);
      chuyenGan(function (l) {
        var giua = xenBai.parentNode && l.shift(); if (giua) xenBai.innerHTML = '<a href="' + anToan(giua.u) + '">' + anhNho(giua) + '<span><small>Đọc tiếp</small><b>' + anToan(giua.t) + '</b></span></a>'; else xenBai.remove();
        if (ke.parentNode && l.length > 6) { ke.setAttribute('aria-label', 'Chuyện nên đọc'); ke.innerHTML = '<p><b>' + (khan_ ? 'Xem thêm' : 'Ông Đồ kể tiếp') + '</b></p>' + l.slice(4, 7).map(function (b) { return '<a href="' + anToan(b.u) + '">' + anhNho(b) + '<b>' + anToan(b.t) + '</b></a>'; }).join(''); gon(); }
        l = l.slice(0, 4); if (l.length < 2) return docTiep.remove(); if (l.length === 3) l.pop();
        docTiep.innerHTML = '<h2>' + (khan_ ? 'Bài khấn và lễ liên quan' : laBai ? 'Chuyện gần với bài này' : 'Đọc thêm trong làng') + '</h2><div>' + l.map(function (b) { return '<a href="' + anToan(b.u) + '">' + anhNho(b) + '<b>' + anToan(b.t) + '</b></a>'; }).join('') + '</div>';
        $$('img', docTiep).concat($$('img', xenBai), $$('img', ke)).forEach(function (i) { i.onerror = function () { i.remove(); }; });
      });
    }
    addEventListener('scroll', tai, { passive: true }); setTimeout(tai, 6000);

    /* ---- Hộp mời theo dõi giữa bài. Mỗi bài một hộp có ông Đồ, bài dài thêm một dòng nhỏ gần cuối. Kênh chọn theo tên bài nên mở lại vẫn thế.
       Bài khấn: chỉ một dòng ở cuối bài, không chen vào lời khấn. ---- */
    if (!laBai || !than) return;
    function chon(ds, bo) { var l = ds.filter(function (k) { return k !== bo && da.indexOf(k) < 0; }); if (!l.length) l = ds.filter(function (k) { return k !== bo; }); return l[so % l.length]; }
    var CHINH = ['yt', 'fb', 'tt', 'yt', 'fb', 'tt', 'yt', 'fb', 'yt', 'bot'], PHU = ['fb', 'yt', 'tt', 'bot', 'fb', 'yt', 'tg', 'tt', 'ig', 'yt', 'fb', 'th'];
    var LOI = { yt: 'Ông còn kể chuyện xưa trên YouTube', fb: 'Có chuyện mới, ông đăng cả trên Facebook', tt: 'Bận thì nghe chuyện ngắn trên TikTok', bot: 'Cần tra ngày, nhắn cho bot trên Telegram' };
    var DONG = { yt: 'Chuyện mới của ông Đồ có trên YouTube.', fb: 'Chuyện mới của ông Đồ có trên Facebook.', tt: 'Chuyện ngắn của ông Đồ có trên TikTok.', bot: 'Đổi lịch, tra tuổi ngay trong Telegram.', tg: 'Tờ lịch mỗi ngày có trên kênh Telegram.', ig: 'Bạn gặp ông Đồ trên Instagram nữa nhé.', th: 'Bạn gặp ông Đồ trên Threads nữa nhé.' };
    function dongNho(k) { var o = d.createElement('aside'); o.className = 'moi-dong'; o.setAttribute('aria-label', 'Theo dõi Lịch Xưa'); o.innerHTML = lk(k, '', hinh(KENH[k][1], 40) + '<span>' + (khan_ ? DONG[k].replace('Chuyện mới của ông Đồ', 'Bài mới của Lịch Xưa') : DONG[k]) + '</span><b>' + KENH[k][3] + '</b>', 'cuoi-bai'); return o; }
var chia = $('.chia');
    if (chia) {
      /* Hàng chia sẻ của theme: đổi chữ thành icon cho gọn một dòng */
      [['a[href*="facebook"]', 'facebook'], ['a[href*="t.me"]', 'telegram'], ['.nut-chep-lk', 'chep-link']].forEach(function (x) { var n = $(x[0], chia); if (!n) return; n.setAttribute('aria-label', n.textContent.trim()); n.title = n.textContent.trim(); n.innerHTML = hinh(x[1], 30); });
      chia.className += ' gon'; chia.insertAdjacentHTML('afterbegin', '<b>Chia sẻ</b>');
      if (!khan_) chia.insertAdjacentHTML('beforeend', lk('gg', 'nut nut-dg', hinh('danh-gia', 30) + 'Đánh giá', 'cuoi-bai'));
    }
    if (khan_) { than.appendChild(dongNho(chon(['tg', 'fb', 'yt']))); return; }
    /* Chỗ đặt: trước một tiêu đề mục mà ngay trên là đoạn chữ hay danh sách, không dính ô lời cụ hay khối tranh khác */
    var tren = than.getBoundingClientRect().top, cao_ = than.offsetHeight, dat = [];
    function choDat(tl, tu, den) {
      var t = null, xa = 1; muc.forEach(function (h, i) {
        var v = (h.getBoundingClientRect().top - tren) / cao_, tr = h.previousElementSibling; if (i < 1 || v < tu || v > den || !tr || dat.some(function (x) { return Math.abs(x.getBoundingClientRect().top - h.getBoundingClientRect().top) < 420; })) return;
        var x = Math.abs(v - tl) + (/^(P|UL|OL)$/.test(tr.tagName) && !tr.className ? 0 : /cu-do|kb|tranh|sap/.test(tr.className) || tr.querySelector('img') ? .16 : .05); if (x < xa) { xa = x; t = h; }
      }); if (t) dat.push(t); return t;
    }
    /* Bốn chỗ nghỉ, cách nhau ít nhất nửa màn hình: đồ nghề (chỉ màn hình hẹp, máy tính đã có ở cột bên), mời theo dõi, một chuyện có tranh, dòng theo dõi nhỏ */
    var h1_ = choDat(.42, .3, .62) || choDat(.42, .08, .92), k1 = chon(CHINH), hDo = choDat(.18, .04, .34), hBai = cao_ > 2400 && choDat(.66, .5, .82), h2_ = cao_ > 3600 && choDat(.88, .74, .97);
    if (hDo) {
      var xd = d.createElement('nav'); xd.className = 'xen-do'; xd.setAttribute('aria-label', 'Công cụ hợp với bài');
      xd.innerHTML = '<b>Thử ngay</b>' + (HOP[nhom] || HOP.chung).filter(function (t) { return DO[t]; }).slice(0, 3).map(function (t) { return '<a href="/p/' + t + '.html"><img alt="" src="' + GOC + 'tranh/icon/' + DO[t][0] + '.svg" width="44" height="44" loading="lazy">' + DO[t][1] + '</a>'; }).join('');
      than.insertBefore(xd, hDo); d.body.classList.add('co-xen-do');
    }
    if (hBai) than.insertBefore(xenBai, hBai);
    if (h1_) {
      var m = d.createElement('aside'); m.className = 'moi-theo k-' + k1; m.setAttribute('aria-label', 'Theo dõi Lịch Xưa');
      m.innerHTML = '<img class="moi-ong" alt="" src="' + GOC + 'cu-do/cu-do-' + { yt: 'goi-video', fb: 'cho-chu', tt: 'dien-thoai', bot: 'giup-tra-lich' }[k1] + '.svg" width="640" height="800" loading="lazy" decoding="async"><div><b>' + LOI[k1] + '</b>' + lk(k1, 'moi-nut', hinh(KENH[k1][1], 30) + KENH[k1][3], 'giua-bai') + '</div>';
      than.insertBefore(m, h1_);
    }
    if (h2_) than.insertBefore(dongNho(chon(PHU, k1)), h2_);
  }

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
