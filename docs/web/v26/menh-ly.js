/* ===== Mệnh lý: phần tính của hai công cụ Bát Tự và Huyền Không phi tinh.
   dung.mjs ghép tệp này sau cong-cu-tinh.js; gọi qua XN.bt và XN.hk. Kiểm: node --test test/menh-ly.test.mjs ===== */

/* ---------- Huyền Không phi tinh, theo phép Thẩm thị (沈氏玄空) ----------
   Cung đánh số theo Lạc Thư: 1 Khảm (Bắc) … 9 Ly (Nam). 24 sơn đánh số 0..23 theo chiều kim đồng hồ, 0 = Tý (tâm 0°), mỗi sơn 15°. */
XN.hk = (function (X) {
  function mod(a, n) { return ((a % n) + n) % n; }
  function s9(n) { return mod(n - 1, 9) + 1; }
  var SON = ['Tý', 'Quý', 'Sửu', 'Cấn', 'Dần', 'Giáp', 'Mão', 'Ất', 'Thìn', 'Tốn', 'Tỵ', 'Bính', 'Ngọ', 'Đinh', 'Mùi', 'Khôn', 'Thân', 'Canh', 'Dậu', 'Tân', 'Tuất', 'Càn', 'Hợi', 'Nhâm'];
  var DUONG = [0, 0, 0, 1, 1, 1, 0, 0, 0, 1, 1, 1, 0, 0, 0, 1, 1, 1, 0, 0, 0, 1, 1, 1]; // 1 = dương (bay thuận)
  var THE = [1, 1, 7, 7, 9, 1, 2, 2, 6, 6, 6, 7, 9, 9, 2, 2, 1, 9, 7, 7, 6, 6, 6, 2]; // sao thế quái của từng sơn
  var CUNG = [null, ['Khảm', 'Bắc'], ['Khôn', 'Tây Nam'], ['Chấn', 'Đông'], ['Tốn', 'Đông Nam'], ['Trung', 'giữa nhà'], ['Càn', 'Tây Bắc'], ['Đoài', 'Tây'], ['Cấn', 'Đông Bắc'], ['Ly', 'Nam']];
  var LONG = ['Địa', 'Thiên', 'Nhân'];
  var BAY = [5, 6, 7, 8, 9, 1, 2, 3, 4];
  var HIEN = [4, 9, 2, 3, 5, 7, 8, 1, 6]; // thứ tự ô khi vẽ, Nam ở trên
  var CUA = { 1: [6, 8], 8: [3, 1], 3: [8, 4], 4: [9, 3], 9: [4, 2], 2: [7, 9], 7: [2, 6], 6: [1, 7] };

  function cungCua(i) { return [1, 8, 3, 4, 9, 2, 7, 6][Math.floor(mod(i + 1, 24) / 3)]; }
  function longCua(i) { return mod(i + 1, 3); } // 0 Địa, 1 Thiên, 2 Nhân
  function sonTaiCung(c, l) { for (var i = 0; i < 24; i++) if (cungCua(i) === c && longCua(i) === l) return i; return -1; }
  /* Đưa sao `giua` vào trung cung rồi bay; trả mảng theo số cung 1..9. */
  function phi(giua, thuan) { var o = [0]; BAY.forEach(function (c, i) { o[c] = s9(giua + (thuan ? i : -i)); }); return o; }
  function vanNam(y) { return mod(Math.floor((y - 1864) / 20), 9) + 1; }

  /* Sơn bàn hoặc hướng bàn: n là vận tinh ở cung toạ/hướng, l là nguyên long của sơn toạ/hướng. */
  function ban(n, l, van, thay) {
    var muon = sonTaiCung(n === 5 ? van : n, l), giua = thay && n !== 5 ? THE[muon] : n;
    return { giua: giua, thuan: !!DUONG[muon], o: phi(giua, !!DUONG[muon]), goc: n, muon: muon, the: giua !== n };
  }
  function ca9(f) { for (var c = 1; c <= 9; c++) if (!f(c)) return false; return true; }
  function lienTiep(a, b, c) { var s = [a, b, c].sort(function (x, y) { return x - y; }).join(''); return ['123', '234', '345', '456', '567', '678', '789', '189', '129'].indexOf(s) >= 0; }
  function phuMau(a, b, c) { var s = [a, b, c].sort(function (x, y) { return x - y; }).join(''); return s === '147' || s === '258' || s === '369'; }

  /* van: vận lập tinh bàn 1..9; toa: chỉ số sơn toạ 0..23; thay: dùng thế quái (kiêm hướng). */
  function tinhBan(van, toa, thay) {
    var huong = mod(toa + 12, 24), cT = cungCua(toa), cH = cungCua(huong), V = phi(van, true);
    var son = ban(V[cT], longCua(toa), van, thay), hg = ban(V[cH], longCua(huong), van, thay), M = son.o, H = hg.o;
    var cuc = [];
    if (M[cT] === van && H[cH] === van) cuc.push('vuongSonVuongHuong');
    if (M[cH] === van && H[cT] === van) cuc.push('thuongSonHaThuy');
    if (M[cH] === van && H[cH] === van) cuc.push('songTinhDaoHuong');
    if (M[cT] === van && H[cT] === van) cuc.push('songTinhDaoToa');
    if (ca9(function (c) { return M[c] === c; })) cuc.push('sonPhucNgam');
    if (ca9(function (c) { return M[c] + c === 10; })) cuc.push('sonPhanNgam');
    if (ca9(function (c) { return H[c] === c; })) cuc.push('huongPhucNgam');
    if (ca9(function (c) { return H[c] + c === 10; })) cuc.push('huongPhanNgam');
    if (ca9(function (c) { return M[c] + V[c] === 10; })) cuc.push('hopThapSon');
    if (ca9(function (c) { return H[c] + V[c] === 10; })) cuc.push('hopThapHuong');
    if (ca9(function (c) { return M[c] + H[c] === 10; })) cuc.push('hopThapSonHuong');
    if (ca9(function (c) { return phuMau(M[c], H[c], V[c]); })) cuc.push('phuMauTamBan');
    if (ca9(function (c) { return lienTiep(M[c], H[c], V[c]); })) cuc.push('lienChauTamBan');
    /* Thành môn: hai cung kề cung hướng, dùng được khi vượng tinh đương vận bay tới chính cung đó. */
    var mon = CUA[cH].map(function (c, i) {
      var n = V[c], muon = sonTaiCung(n === 5 ? van : n, longCua(huong)), o = phi(n, !!DUONG[muon]);
      return { cung: c, loai: i ? 'phụ' : 'chính', son: sonTaiCung(c, longCua(huong)), dung: o[c] === van };
    });
    return { van: van, toa: toa, huong: huong, cungToa: cT, cungHuong: cH, V: V, M: M, H: H, son: son, hg: hg, cuc: cuc, mon: mon };
  }

  /* Đọc số độ la bàn (0 = Bắc, theo chiều kim đồng hồ): sơn nào, lệch bao nhiêu, có kiêm hay phạm không vong. */
  function doDo(do_) {
    var x = mod(do_, 360), i = Math.floor(mod(x + 7.5, 360) / 15), lech = mod(x - i * 15 + 180, 360) - 180, ke = mod(i + (lech < 0 ? -1 : 1), 24), bien = 7.5 - Math.abs(lech);
    return { do: x, son: i, lech: lech, kiem: Math.abs(lech) > 4.5 + 1e-9, ke: ke, khongVong: bien <= 1.5 + 1e-9 ? (cungCua(i) === cungCua(ke) ? 'tiểu' : 'đại') : '' };
  }

  /* Lưu niên, lưu nguyệt. Năm đổi ở Lập Xuân, tháng đổi ở tiết (không theo tháng âm). */
  function nienTinh(y) { return mod(11 - mod(y, 9), 9) || 9; }
  function nguyetTinh(y, m) { return s9([8, 5, 2][mod(y - 4, 12) % 3] - m); } // m: 0 = tháng Dần
  function thoiDiem(n) { // n = {d,m,y}: lấy giữa trưa giờ Việt Nam
    var kd = X.kinhDo(X.jd(n.d, n.m, n.y) + 0.5), th = Math.floor(mod(kd - 315, 360) / 30), nam = n.m <= 2 && th >= 10 ? n.y - 1 : n.y;
    return { nam: nam, thang: th, nien: nienTinh(nam), nguyet: nguyetTinh(nam, th), van: vanNam(nam) };
  }

  /* Trạng thái 9 sao trong vận đang xét (nhiều phái chia khác nhau, đây là cách thường gặp). */
  function trangThai(sao, van) {
    var k = mod(sao - van, 9);
    if (k === 0) return 'vượng';
    if (k === 1) return 'sinh khí';
    if (k === 2) return 'tiến khí';
    if (k === 8) return 'thoái khí';
    if (k === 7) return 'suy';
    return sao === 5 ? 'sát khí' : 'tử khí';
  }

  return { SON: SON, CUNG: CUNG, LONG: LONG, HIEN: HIEN, THE: THE, DUONG: DUONG, cungCua: cungCua, longCua: longCua, phi: phi, tinhBan: tinhBan, doDo: doDo, vanNam: vanNam, nienTinh: nienTinh, nguyetTinh: nguyetTinh, thoiDiem: thoiDiem, trangThai: trangThai };
})(XN);

/* ---------- Bát Tự (Tứ Trụ) ----------
   Can 0..9 từ Giáp, chi 0..11 từ Tý, trụ 0..59 từ Giáp Tý. Năm đổi ở Lập Xuân, tháng đổi ở 12 tiết. */
XN.bt = (function (X) {
  function mod(a, n) { return ((a % n) + n) % n; }
  var HANH = ['Mộc', 'Hỏa', 'Thổ', 'Kim', 'Thủy'];
  var TANG = [[9], [5, 9, 7], [0, 2, 4], [1], [4, 1, 9], [2, 4, 6], [3, 5], [5, 3, 1], [6, 8, 4], [7], [4, 7, 3], [8, 0]];
  var TI_LE = { 1: [1], 2: [0.7, 0.3], 3: [0.6, 0.3, 0.1] };
  var TS = ['Trường Sinh', 'Mộc Dục', 'Quan Đới', 'Lâm Quan', 'Đế Vượng', 'Suy', 'Bệnh', 'Tử', 'Mộ', 'Tuyệt', 'Thai', 'Dưỡng'];
  var TS_GOC = [11, 6, 2, 9, 2, 9, 5, 0, 8, 3];
  var THAN = [['Tỷ Kiên', 'Kiếp Tài'], ['Thực Thần', 'Thương Quan'], ['Thiên Tài', 'Chính Tài'], ['Thất Sát', 'Chính Quan'], ['Thiên Ấn', 'Chính Ấn']];
  var TIET = ['Lập Xuân', 'Kinh Trập', 'Thanh Minh', 'Lập Hạ', 'Mang Chủng', 'Tiểu Thử', 'Lập Thu', 'Bạch Lộ', 'Hàn Lộ', 'Lập Đông', 'Đại Tuyết', 'Tiểu Hàn'];

  function tru(c, h) { return mod(6 * c - 5 * h, 60); }
  function ten(t) { return X.CAN[t % 10] + ' ' + X.CHI[t % 12]; }
  function hanhCan(c) { return HANH[Math.floor(c / 2)]; }
  function thanCua(nhat, c) { return THAN[mod(Math.floor(c / 2) - Math.floor(nhat / 2), 5)][c % 2 === nhat % 2 ? 0 : 1]; }
  function truongSinh(c, h) { return TS[c % 2 ? mod(TS_GOC[c] - h, 12) : mod(h - TS_GOC[c], 12)]; }
  function canDan(canNam) { return mod((canNam % 5) * 2 + 2, 10); } // ngũ hổ độn
  function khongVong(t) { var a = mod(10 - 2 * Math.floor(t / 10), 12); return [a, a + 1]; }
  function napAm(t) { return X.menhNam(1984 + t).ten; }

  /* Lệch của giờ Mặt Trời thật so với giờ trung bình, tính bằng phút (công thức NOAA). */
  function phuongTrinhThoiGian(n, gio) {
    var dau = X.jd(1, 1, n.y), g = 2 * Math.PI / 365 * (X.jd(n.d, n.m, n.y) - dau + (gio - 12) / 24);
    return 229.18 * (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g));
  }
  /* Thời điểm (ngày Julius lẻ, mốc 0 giờ GMT+7) Mặt Trời tới kinh độ `goc`, dò quanh `gan`. */
  function mocTiet(goc, gan) {
    var a = gan - 25, b = gan + 25;
    for (var i = 0; i < 40; i++) { var g = (a + b) / 2; if (mod(X.kinhDo(g) - goc + 180, 360) - 180 < 0) a = g; else b = g; }
    return (a + b) / 2;
  }
  function congLich(n, nam, thang, ngay) {
    var t = n.m - 1 + thang, y = n.y + nam + Math.floor(t / 12), m = mod(t, 12) + 1, d = n.d;
    while (!X.hopLe(d, m, y)) d--;
    return X.tuJd(X.jd(d, m, y) + ngay);
  }

  /* o: {d,m,y,h,p, khongGio, nu, mui (UTC), kinhDo, heGio: 'dan'|'tb'|'that', ranh: 'nuaDem'|'gioTy'|'tachTy'} */
  function laSo(o) {
    var mui = o.mui === undefined ? 7 : o.mui, gio = o.khongGio ? 12 : o.h, phut = o.khongGio ? 0 : o.p;
    var jdn = X.jd(o.d, o.m, o.y), luc = jdn + (gio + phut / 60 - mui + 7) / 24; // thời điểm sinh thật, để so với tiết
    var kd = X.kinhDo(luc), th = Math.floor(mod(kd - 315, 360) / 30), namBT = o.m <= 2 && th >= 10 ? o.y - 1 : o.y;
    /* Giờ dùng cho trụ ngày và trụ giờ */
    var lech = 0;
    if (!o.khongGio && o.heGio && o.heGio !== 'dan' && o.kinhDo !== undefined && o.kinhDo !== null) lech = 4 * (o.kinhDo - 15 * mui) + (o.heGio === 'that' ? phuongTrinhThoiGian(o, gio - mui) : 0);
    var tong = gio * 60 + phut + Math.round(lech), jdnG = jdn + Math.floor(tong / 1440), pg = mod(tong, 1440);
    var khuya = !o.khongGio && pg >= 23 * 60, ranh = o.ranh || 'nuaDem';
    var ngay = mod(jdnG - 2451551 + (khuya && ranh === 'gioTy' ? 1 : 0), 60), nhat = ngay % 10;
    var nam = mod(namBT - 1984, 60), cThang = mod(canDan(nam % 10) + th, 10), thang = tru(cThang, mod(th + 2, 12));
    var gioTru = null, hg = null;
    if (!o.khongGio) { hg = mod(Math.floor((pg / 60 + 1) / 2), 12); var canNgayGio = khuya && ranh === 'tachTy' ? (nhat + 1) % 10 : nhat; gioTru = tru(mod((canNgayGio % 5) * 2 + hg, 10), hg); }

    var ds = [['Năm', nam], ['Tháng', thang], ['Ngày', ngay]]; if (gioTru !== null) ds.push(['Giờ', gioTru]);
    var kv = khongVong(ngay);
    var tru4 = ds.map(function (x, i) {
      var t = x[1], c = t % 10, h = t % 12;
      return { ten: x[0], tru: t, can: c, chi: h, than: i === 2 ? 'Nhật chủ' : thanCua(nhat, c), tang: TANG[h].map(function (k) { return { can: k, than: thanCua(nhat, k) }; }), truongSinh: truongSinh(nhat, h), napAm: napAm(t), khong: i !== 2 && kv.indexOf(h) >= 0 };
    });

    /* Đếm ngũ hành: bề mặt (can và khí chính của chi), và có tính tàng can theo tỉ lệ. */
    var mat = [0, 0, 0, 0, 0], sau = [0, 0, 0, 0, 0], goc = false;
    tru4.forEach(function (t, i) {
      var e = Math.floor(t.can / 2); mat[e]++; sau[e]++;
      mat[Math.floor(TANG[t.chi][0] / 2)]++;
      TANG[t.chi].forEach(function (k, j) { var v = Math.floor(k / 2); sau[v] += TI_LE[TANG[t.chi].length][j]; if (v === Math.floor(nhat / 2)) goc = true; });
    });
    var eN = Math.floor(nhat / 2), eAn = mod(eN - 1, 5), tongSau = sau.reduce(function (a, b) { return a + b; }, 0);
    var tro = (sau[eN] - 1 + sau[eAn]) / (tongSau - 1), eT = Math.floor(TANG[mod(th + 2, 12)][0] / 2), lenh = eT === eN || eT === eAn, the = tro > 0.5;
    var nhanDinh = lenh && the ? 'ho' : !lenh && tro < 0.4 ? 'hao' : 'xen';

    /* Đại vận: năm dương nam hoặc âm nữ đi thuận. 3 ngày = 1 năm, 1 ngày = 4 tháng. */
    var thuan = o.chieu === 'thuan' ? true : o.chieu === 'nghich' ? false : (nam % 2 === 0) === !o.nu;
    var moc = mocTiet(mod(315 + 30 * (th + (thuan ? 1 : 0)), 360), luc + (thuan ? 15 : -15)), cach = Math.abs(moc - luc), tongNgay = Math.round(cach * 120);
    var bd = { nam: Math.floor(tongNgay / 360), thang: Math.floor(tongNgay % 360 / 30), ngay: tongNgay % 30 };
    var ngayVan = congLich({ d: o.d, m: o.m, y: o.y }, bd.nam, bd.thang, bd.ngay);
    var van = []; for (var k = 1; k <= 9; k++) { var t = mod(thang + (thuan ? k : -k), 60); van.push({ tru: t, tu: ngayVan.y + 10 * (k - 1), than: thanCua(nhat, t % 10), truongSinh: truongSinh(nhat, t % 12), napAm: napAm(t) }); }

    return {
      namBT: namBT, thangTiet: th, tiet: TIET[th], tru: tru4, nhat: nhat, khongVong: kv,
      gioDung: o.khongGio ? null : { phut: pg, lech: Math.round(lech), ngay: X.tuJd(jdnG) },
      khuya: khuya,
      thaiNguyen: tru((cThang + 1) % 10, mod(th + 5, 12)),
      cungMenh: hg === null ? null : (function () { var h = mod(mod(-th, 12) + (3 - hg), 12); return tru(mod(canDan(nam % 10) + mod(h - 2, 12), 10), h); })(),
      mat: mat, sau: sau.map(function (v) { return Math.round(v * 10) / 10; }),
      nhanDinh: nhanDinh, lenh: lenh, goc: goc, the: the,
      daiVan: { thuan: thuan, batDau: bd, ngay: ngayVan, ds: van },
      satTiet: Math.min(Math.abs(mocTiet(mod(315 + 30 * th, 360), luc - 15) - luc), Math.abs(mocTiet(mod(345 + 30 * th, 360), luc + 15) - luc)) * 24 // cách mốc tiết gần nhất, tính bằng giờ
    };
  }
  function luuNien(nhat, tu, so) { var o = []; for (var y = tu; y < tu + so; y++) { var t = mod(y - 1984, 60); o.push({ nam: y, tru: t, than: thanCua(nhat, t % 10), truongSinh: truongSinh(nhat, t % 12), tang: TANG[t % 12].map(function (k) { return { can: k, than: thanCua(nhat, k) }; }) }); } return o; }

  return { HANH: HANH, TANG: TANG, TRUONG_SINH: TS, TIET: TIET, tru: tru, ten: ten, hanhCan: hanhCan, than: thanCua, truongSinh: truongSinh, khongVong: khongVong, napAm: napAm, phuongTrinhThoiGian: phuongTrinhThoiGian, mocTiet: mocTiet, laSo: laSo, luuNien: luuNien };
})(XN);

/* ===== Link mở lại đúng lá số, quẻ, căn nhà. Mọi thứ nằm sau dấu # nên trình duyệt không gửi lên máy chủ.
   Không bao giờ ghi tên, câu hỏi, ghi chú, năm sinh người ở vào link. Giá trị lạ thì trả null, công cụ mở như thường. ===== */
XN.lk = (function (XN) {
  'use strict';
  function h2(n) { return (n < 10 ? '0' : '') + n; }
  function tach(bam, khoa) { if (bam.indexOf('#' + khoa + '=') !== 0) return null; var r = {}; bam.slice(1).split('&').forEach(function (x) { var i = x.indexOf('='); if (i > 0) r[x.slice(0, i)] = x.slice(i + 1); }); return r; }
  function ghep(ds) { return '#' + ds.filter(function (x) { return x[1] !== '' && x[1] !== null && x[1] !== undefined; }).map(function (x) { return x[0] + '=' + x[1]; }).join('&'); }
  function chuNgay(o) { return o.y + '-' + h2(o.m) + '-' + h2(o.d); }
  function docNgay(s) { var m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(s || ''), o = m && { d: +m[3], m: +m[2], y: +m[1] }; return o && o.y >= 1900 && o.y <= 2100 && XN.hopLe(o.d, o.m, o.y) ? o : null; }
  function docGio(s) { var m = /^(\d\d)\.(\d\d)$/.exec(s || ''); return m && +m[1] < 24 && +m[2] < 60 ? { h: +m[1], p: +m[2] } : null; }
  function mot(s, ds, macDinh) { return ds.indexOf(s) >= 0 ? s : macDinh; }
  function nguyen(s, a, b, macDinh) { return /^-?\d{1,4}$/.test(s || '') && +s >= a && +s <= b ? +s : macDinh; }

  /* Bát Tự: nơi sinh chỉ ghi khi người xem chọn giờ Mặt Trời */
  function vietBatTu(o) { return ghep([['sinh', chuNgay(o)], ['gio', o.khongGio ? '' : h2(o.h) + '.' + h2(o.p)], ['gt', o.nu ? 'nu' : 'nam'], ['mui', o.mui === 7 ? '' : o.mui], ['he', o.heGio === 'dan' ? '' : o.heGio], ['noi', o.heGio === 'dan' ? '' : o.kinhDo.toFixed(2)], ['ranh', o.ranh === 'nuaDem' ? '' : o.ranh], ['chieu', o.chieu]]); }
  function docBatTu(bam, noi) {
    var r = tach(bam, 'sinh'), n = r && docNgay(r.sinh), g = r && (r.gio === undefined ? { h: 12, p: 0, khong: true } : docGio(r.gio)); if (!n || !g || !/^(nam|nu)$/.test(r.gt || '')) return null;
    return { d: n.d, m: n.m, y: n.y, h: g.h, p: g.p, khongGio: !!g.khong, nu: r.gt === 'nu', mui: nguyen(r.mui, -12, 14, 7), heGio: mot(r.he, ['dan', 'tb', 'that'], 'dan'), kinhDo: +mot(r.noi, noi, '105.85'), ranh: mot(r.ranh, ['nuaDem', 'gioTy', 'tachTy'], 'nuaDem'), chieu: mot(r.chieu, ['thuan', 'nghich'], '') };
  }
  /* Tử Vi: phái ghi bằng số thứ tự của từng lựa chọn, theo đúng thứ tự trong XN.tv.PHAI */
  function vietTuVi(o, phai) { var P = XN.tv.PHAI; return ghep([['sinh', chuNgay(o)], ['gio', h2(o.h)], ['gt', o.nu ? 'nu' : 'nam'], ['phai', Object.keys(P).map(function (k) { return Object.keys(P[k][1]).indexOf(phai[k]); }).join('')]]); }
  function docTuVi(bam) {
    var r = tach(bam, 'sinh'), n = r && docNgay(r.sinh), P = XN.tv.PHAI, phai = XN.tv.phaiMau('nam'); if (!n || !/^([01]\d|2[0-3])$/.test(r.gio || '') || !/^(nam|nu)$/.test(r.gt || '')) return null;
    Object.keys(P).forEach(function (k, i) { var v = Object.keys(P[k][1])[(r.phai || '').charAt(i)]; if (v) phai[k] = v; });
    return { d: n.d, m: n.m, y: n.y, h: +r.gio, nu: r.gt === 'nu', phai: phai };
  }
  /* Quẻ: Lục Hào ghi sáu lần gieo từ hào Sơ, Mai Hoa ghi quẻ trên, quẻ dưới, hào động. Không ghi các con số người gieo đưa ra. */
  function luc(t, ranh) { return [['luc', chuNgay(t) + '-' + h2(t.h) + '.' + h2(t.p || 0)], ['ranh', ranh === 'nuaDem' ? 'nuaDem' : '']]; }
  function vietQue(u) { return ghep((u.kieu === 'mai' ? [['mai', u.t + '-' + u.h + '-' + u.dong], ['cach', u.cach]] : [['que', u.ds.join('')], ['viec', u.viec]]).concat(luc(u.luc, u.ranh))); }
  function docQue(bam) {
    var r = tach(bam, 'que'), mai = r ? null : tach(bam, 'mai'), x = r || mai; if (!x) return null;
    var l = x.luc || '', n = docNgay(l.slice(0, 10)), g = l.charAt(10) === '-' ? docGio(l.slice(11)) : null; if (!n || !g) return null;
    var o = { luc: { d: n.d, m: n.m, y: n.y, h: g.h, p: g.p }, ranh: x.ranh === 'nuaDem' ? 'nuaDem' : 'gioTy' }, m;
    if (r) { if (!/^[6-9]{6}$/.test(r.que)) return null; o.kieu = 'luc'; o.ds = r.que.split('').map(Number); o.viec = nguyen(r.viec, 0, XN.kd.DUNG.length - 1, 1); return o; }
    m = /^([1-8])-([1-8])-([1-6])$/.exec(mai.mai); if (!m) return null; o.kieu = 'mai'; o.t = +m[1]; o.h = +m[2]; o.dong = +m[3]; o.cach = mot(mai.cach, ['gio', 'so', 'tay'], 'tay'); return o;
  }
  /* Lập cực: chỉ hướng nhà, năm xây và cách tính */
  function vietNha(s) { return ghep([['huong', Math.round(s.do * 100) / 100 % 360], ['nam', s.nam], ['thay', s.thay ? 1 : ''], ['chia', s.chia === 'luoi' ? 'luoi' : '']]); }
  function docNha(bam) { var r = tach(bam, 'huong'), n = r && nguyen(r.nam, 1864, 2043, 0); return n && /^\d{1,3}(\.\d{1,2})?$/.test(r.huong) && +r.huong < 360 ? { do: +r.huong, nam: n, thay: r.thay === '1', chia: r.chia === 'luoi' ? 'luoi' : 'quat' } : null; }

  return { vietBatTu: vietBatTu, docBatTu: docBatTu, vietTuVi: vietTuVi, docTuVi: docTuVi, vietQue: vietQue, docQue: docQue, vietNha: vietNha, docNha: docNha };
})(XN);
/* ===== Mệnh lý: phần tính thêm và bảng tra (hợp xung, thần sát, tra ngược, phương vị năm, cặp sao).
   Ghép sau menh-ly-tinh.js, nối thêm vào XN.bt và XN.hk. Kiểm: node --test test/menh-ly.test.mjs ===== */

/* ---------- Bát Tự: quan hệ can chi ---------- */
(function (X, B) {
  function mod(a, n) { return ((a % n) + n) % n; }
  var C = X.CAN, D = X.CHI;
  var CAN_HOP = ['Thổ', 'Kim', 'Thủy', 'Mộc', 'Hỏa']; // Giáp Kỷ, Ất Canh, Bính Tân, Đinh Nhâm, Mậu Quý
  var LUC_HOP = { 0: 'Thổ', 2: 'Mộc', 3: 'Hỏa', 4: 'Kim', 5: 'Thủy', 6: 'Thổ' }; // theo chi nhỏ hơn trong cặp; Ngọ Mùi có sách ghi là Hỏa
  var TAM_HOP = [{ h: 'Thủy', c: [8, 0, 4] }, { h: 'Mộc', c: [11, 3, 7] }, { h: 'Hỏa', c: [2, 6, 10] }, { h: 'Kim', c: [5, 9, 1] }]; // chi giữa đứng thứ hai
  var TAM_HOI = [{ h: 'Mộc', c: [2, 3, 4], p: 'Đông' }, { h: 'Hỏa', c: [5, 6, 7], p: 'Nam' }, { h: 'Kim', c: [8, 9, 10], p: 'Tây' }, { h: 'Thủy', c: [11, 0, 1], p: 'Bắc' }];
  var HINH3 = [[2, 5, 8], [1, 10, 7]], TU_HINH = [4, 6, 9, 11];
  var PHA = [[0, 9], [6, 3], [8, 5], [2, 11], [4, 1], [10, 7]];

  function nhom3(c) { for (var i = 0; i < 4; i++) if (TAM_HOP[i].c.indexOf(c) >= 0) return i; }
  /* Quan hệ giữa hai can. */
  function haiCan(a, b) {
    var k = mod(a - b, 10), o = [];
    if (k === 5) o.push({ loai: 'Can hợp', kieu: 'hop', hanh: CAN_HOP[Math.min(a, b)] });
    if (Math.min(a, b) < 4 && Math.abs(a - b) === 6) o.push({ loai: 'Can xung', kieu: 'xung' }); // Giáp Canh, Ất Tân, Bính Nhâm, Đinh Quý
    return o;
  }
  /* Quan hệ giữa hai chi, chưa kể bộ ba. */
  function haiChi(a, b) {
    var o = [], t = mod(a + b, 12), n = Math.min(a, b), l = Math.max(a, b);
    if (t === 1) o.push({ loai: 'Lục hợp', kieu: 'hop', hanh: LUC_HOP[n === 0 ? 0 : n] });
    if (a !== b && nhom3(a) === nhom3(b)) { var g = TAM_HOP[nhom3(a)]; if (a === g.c[1] || b === g.c[1]) o.push({ loai: 'Bán hợp', kieu: 'hop', hanh: g.h }); }
    if (l - n === 6) o.push({ loai: 'Lục xung', kieu: 'xung' });
    if (t === 7) o.push({ loai: 'Lục hại', kieu: 'hai' });
    if (n === 0 && l === 3) o.push({ loai: 'Hình', kieu: 'hinh', ghi: 'Tý Mão' });
    HINH3.forEach(function (g) { if (a !== b && g.indexOf(a) >= 0 && g.indexOf(b) >= 0) o.push({ loai: 'Hình', kieu: 'hinh', ghi: g.map(function (x) { return D[x]; }).join(' ') }); });
    if (a === b && TU_HINH.indexOf(a) >= 0) o.push({ loai: 'Tự hình', kieu: 'hinh' });
    if (PHA.some(function (p) { return p[0] === a && p[1] === b || p[0] === b && p[1] === a; })) o.push({ loai: 'Phá', kieu: 'pha' });
    return o;
  }
  /* ds: [{ten, can, chi}] → mọi quan hệ trong nhóm. `o` là vị trí các trụ tham gia. `tang` 'can' | 'chi'. */
  function quanHe(ds) {
    var kq = [], da3 = [];
    [[TAM_HOP, 'Tam hợp'], [TAM_HOI, 'Tam hội']].forEach(function (x) {
      x[0].forEach(function (g, gi) {
        var vt = g.c.map(function (c) { var r = []; ds.forEach(function (t, i) { if (t.chi === c) r.push(i); }); return r; });
        if (vt.every(function (r) { return r.length; })) { kq.push({ loai: x[1], kieu: 'hop', tang: 'chi', hanh: g.h, o: [].concat.apply([], vt).sort(), chu: g.c.map(function (c) { return D[c]; }).join(' ') }); if (x[1] === 'Tam hợp') da3.push(gi); }
      });
    });
    for (var i = 0; i < ds.length; i++) for (var j = i + 1; j < ds.length; j++) (function (a, b, i, j) {
      haiCan(a.can, b.can).forEach(function (q) { q.tang = 'can'; q.o = [i, j]; q.chu = C[a.can] + ' ' + C[b.can]; q.ke = j - i === 1; kq.push(q); });
      haiChi(a.chi, b.chi).forEach(function (q) {
        if (q.loai === 'Bán hợp' && da3.indexOf(nhom3(a.chi)) >= 0) return; // đã đủ bộ ba thì không kể lại từng nửa
        q.tang = 'chi'; q.o = [i, j]; q.chu = D[a.chi] + ' ' + D[b.chi]; q.ke = j - i === 1; kq.push(q);
      });
    })(ds[i], ds[j], i, j);
    return kq;
  }

  /* ---------- Thần sát thường gặp ----------
     theo: can ngày · chi năm/ngày (nhóm tam hợp) · chi tháng */
  var TU = {
    'Thiên Ất Quý Nhân': [[1, 7], [0, 8], [11, 9], [11, 9], [1, 7], [0, 8], [1, 7], [6, 2], [5, 3], [5, 3]],
    'Văn Xương': [[5], [6], [8], [9], [8], [9], [11], [0], [2], [3]],
    'Lộc Thần': [[2], [3], [5], [6], [5], [6], [8], [9], [11], [0]],
    'Dương Nhận': [[3], [], [6], [], [6], [], [9], [], [0], []]
  };
  var NHOM = { 'Dịch Mã': [2, 5, 8, 11], 'Đào Hoa': [9, 0, 3, 6], 'Hoa Cái': [4, 7, 10, 1], 'Tướng Tinh': [0, 3, 6, 9] }; // theo thứ tự TAM_HOP: Thủy, Mộc, Hỏa, Kim
  var NGUYET_DUC = [8, 0, 2, 6]; // Nhâm, Giáp, Bính, Canh, cũng theo thứ tự TAM_HOP
  var THIEN_DUC = { 2: 'c3', 3: 'h8', 4: 'c8', 5: 'c7', 6: 'h11', 7: 'c0', 8: 'c9', 9: 'h2', 10: 'c2', 11: 'c1', 0: 'h5', 1: 'c6' };
  var Y_SAT = {
    'Thiên Ất Quý Nhân': 'Người đỡ đầu. Sách coi là sao lành bậc nhất: lúc bí hay có người chỉ đường.',
    'Văn Xương': 'Chữ nghĩa, học hành, thích tìm hiểu đến nơi đến chốn.',
    'Lộc Thần': 'Phần lộc của chính mình: sức làm, miếng cơm tự tay kiếm.',
    'Dương Nhận': 'Lưỡi dao sắc. Quyết đoán, làm tới cùng; quá tay thì dễ đứt tay.',
    'Dịch Mã': 'Con ngựa trạm. Hay đi, hay đổi chỗ, ngồi yên lâu thì bứt rứt.',
    'Đào Hoa': 'Duyên dáng, được người ta mến. Không riêng chuyện yêu đương.',
    'Hoa Cái': 'Cái lọng. Thích yên tĩnh, có khiếu nghệ thuật, hợp nghiên cứu.',
    'Tướng Tinh': 'Người cầm quân. Có uy, biết lo việc chung.',
    'Thiên Đức': 'Đức trời. Sách coi là sao che chở, gặp việc dữ cũng bớt.',
    'Nguyệt Đức': 'Đức trăng. Tính hiền hoà, được lòng người.'
  };
  function thanSat(ds) { // ds: tru4 của laSo
    var nhat = ds[2].can, thang = ds[1].chi, kq = [];
    function them(ten, theo, cho, o) { kq.push({ ten: ten, theo: theo, cho: cho, o: o, y: Y_SAT[ten] }); }
    function tim(cho, bo) { var r = []; ds.forEach(function (t, i) { if (i !== bo && cho.indexOf(t.chi) >= 0) r.push(i); }); return r; }
    Object.keys(TU).forEach(function (k) { var c = TU[k][nhat]; if (c.length) them(k, 'can ngày ' + C[nhat], c.map(function (x) { return D[x]; }).join(', '), tim(c)); });
    Object.keys(NHOM).forEach(function (k) {
      [[2, 'chi ngày '], [0, 'chi năm ']].forEach(function (g) {
        var c = NHOM[k][nhom3(ds[g[0]].chi)]; if (g[0] === 0 && nhom3(ds[0].chi) === nhom3(ds[2].chi)) return;
        them(k, g[1] + D[ds[g[0]].chi], D[c], tim([c], c === ds[g[0]].chi ? g[0] : -1));
      });
    });
    var nd = NGUYET_DUC[nhom3(thang)], td = THIEN_DUC[thang], so = +td.slice(1), can = td[0] === 'c', r = [], r2 = [];
    ds.forEach(function (t, i) { if ((can ? t.can : t.chi) === so) r.push(i); if (t.can === nd) r2.push(i); });
    them('Thiên Đức', 'tháng ' + D[thang], can ? C[so] : D[so], r); them('Nguyệt Đức', 'tháng ' + D[thang], C[nd], r2);
    return kq;
  }

  /* Từ bốn trụ (trụ giờ có thể để null) tìm lại ngày dương lịch, giờ Việt Nam. */
  function traNguoc(nam, thang, ngay, gio, tu, den) {
    var kq = [], th = mod(thang % 12 - 2, 12);
    for (var y = tu + mod(nam - (tu - 1984), 60); y <= den; y += 60) {
      var dau = Math.floor(X.jd(4, 2, y) + th * 30.44) - 4;
      for (var j = dau; j < dau + 40; j++) if (mod(j - 2451551, 60) === ngay) {
        /* Không có trụ giờ thì thử cả đầu, giữa, cuối ngày, vì tiết có thể đổi giữa ngày. */
        var n = X.tuJd(j), hop = (gio === null ? [0, 12, 22] : [gio % 12 * 2]).some(function (h) {
          var l = B.laSo({ d: n.d, m: n.m, y: n.y, h: h, p: 0 }).tru; return l[0].tru === nam && l[1].tru === thang && (gio === null || l[3].tru === gio);
        });
        if (hop) kq.push({ d: n.d, m: n.m, y: n.y, h: gio === null ? null : gio % 12 * 2 });
      }
    }
    return kq;
  }
  /* Ba trụ năm tháng ngày của một ngày bất kỳ, lấy giữa trưa. */
  function truNgay(n) { return B.laSo({ d: n.d, m: n.m, y: n.y, khongGio: true }).tru; }
  Object.assign(B, { TAM_HOP: TAM_HOP, TAM_HOI: TAM_HOI, haiCan: haiCan, haiChi: haiChi, quanHe: quanHe, thanSat: thanSat, Y_SAT: Y_SAT, traNguoc: traNguoc, truNgay: truNgay });
})(XN, XN.bt);

/* ---------- Huyền Không: năm, 24 hướng, cặp sao ---------- */
(function (X, K) {
  function mod(a, n) { return ((a % n) + n) % n; }
  var SAO_HANH = [null, 'Thủy', 'Thổ', 'Mộc', 'Mộc', 'Thổ', 'Kim', 'Kim', 'Thổ', 'Hỏa'], V5 = ['Mộc', 'Hỏa', 'Thổ', 'Kim', 'Thủy'];
  /* Quan hệ ngũ hành từ a sang b: 'hoà' | 'sinh' (a sinh b) | 'được sinh' | 'khắc' | 'bị khắc' */
  function sinhKhac(a, b) { return ['hoà', 'sinh', 'khắc', 'bị khắc', 'được sinh'][mod(V5.indexOf(b) - V5.indexOf(a), 5)]; }
  /* Phương vị kiêng động thổ của năm (tính theo năm tiết khí, từ Lập Xuân). */
  function phuongNam(y) {
    var chi = mod(y - 4, 12), n = K.phi(K.nienTinh(y), true), ts = [[10, 12, 14], [4, 6, 8], [22, 0, 2], [16, 18, 20]][chi % 4]; // Thân Tý Thìn → Nam; Tỵ Dậu Sửu → Đông; Dần Ngọ Tuất → Bắc; Hợi Mão Mùi → Tây
    function o(s) { return n.indexOf(s, 1); }
    return { chi: chi, o: n, thaiTue: chi * 2, tuePha: mod(chi * 2 + 12, 24), tamSat: ts, cung: { nguHoang: o(5), nhiHac: o(2), tatXich: o(7), tamBich: o(3), nhatBach: o(1), tuLuc: o(4), lucBach: o(6), batBach: o(8), cuuTu: o(9) } };
  }
  /* 24 toạ hướng của một vận, để tra và lọc. */
  function tatCa(van, thay) { var o = []; for (var i = 0; i < 24; i++) o.push(K.tinhBan(van, i, !!thay)); return o; }

  /* 45 cặp sao, khoá là hai số xếp tăng dần. t: tên hay gọi, y: ý trong sách, d: nay dùng ra sao. */
  var CAP = {
    11: ['', 'Hai dòng nước gặp nhau: học hỏi, đi lại, giao thiệp.', 'Hợp bàn học, góc đọc sách. Phòng dễ lạnh, giữ cho khô và ấm.'],
    12: ['', 'Đất chặn nước. Sách nhắc chuyện vợ chồng lấn lướt nhau.', 'Đừng để chỗ này thành nơi bàn chuyện căng.'],
    13: ['', 'Nước nuôi cây: khởi sự, mở việc mới. Tam Bích hay ồn nên dễ lời qua tiếng lại.', 'Hợp chỗ làm việc cần khởi động. Nói năng nhẹ đi một chút.'],
    14: ['Tứ Nhất đồng cung', 'Cặp học hành nổi tiếng nhất, sách Tử Bạch Quyết gắn với thi đỗ, có danh.', 'Đặt bàn học, kệ sách. Vẫn phải học, bàn không thi hộ.'],
    15: ['', 'Đất vàng chặn nước trắng. Sách khuyên giữ yên.', 'Không khoan đục, không để đồ rung ồn; giữ khô ráo.'],
    16: ['Nhất Lục cộng tông', 'Cặp Hà Đồ hành Thủy: học vấn, chức việc.', 'Hợp phòng làm việc, chỗ học thi.'],
    17: ['Kim Thủy đa tình', 'Vàng sinh nước: khéo ăn nói, đắt duyên; lệch thì ham vui quá chén.', 'Hợp chỗ tiếp bạn, trà nước. Tủ rượu nên khoá.'],
    18: ['', 'Đất chặn nước nhưng cả hai đều là sao trắng. Sách nhắc để ý trẻ nhỏ.', 'Dùng bình thường, có trẻ thì che chắn chỗ trơn, chỗ sâu.'],
    19: ['Thủy Hỏa', 'Hai số cộng lại bằng mười. Đang vận thì nước lửa giúp nhau, hết vận thì chỏi nhau.', 'Đừng để vòi nước sát bếp lửa: dạy theo sách hay theo thợ điện đều đúng.'],
    22: ['Bệnh phù trùng', 'Hai sao Nhị Hắc chồng nhau, sách gắn với ốm vặt.', 'Mở cửa cho thoáng, giữ sạch. Người yếu nên ngủ phòng khác nếu tiện.'],
    23: ['Đấu Ngưu sát', 'Cây chọc vào đất, như trâu húc nhau: cãi cọ, giấy tờ rắc rối.', 'Giữ yên tĩnh; đừng đặt loa, máy ồn. Chuyện giấy tờ thì đọc kỹ.'],
    24: ['', 'Gió lùa trên đất. Sách nhắc chuyện mẹ chồng nàng dâu.', 'Bếp núc ở đây thì chia việc cho rõ.'],
    25: ['Nhị Ngũ giao gia', 'Cặp sách cổ dặn kỹ nhất, gắn với ốm đau.', 'Giữ yên, sạch, sáng. Tránh khoan đục, tránh kê giường người già yếu nếu có chỗ khác.'],
    26: ['', 'Đất sinh vàng: tích của, ruộng vườn. Hết vận thì sách nói sinh keo kiệt.', 'Hợp chỗ để két, tủ hồ sơ.'],
    27: ['Nhị Thất đồng đạo', 'Cặp Hà Đồ hành Hỏa: đang vận thì phát nhanh, hết vận sách dặn coi chừng lửa.', 'Kiểm lại ổ điện, bình ga, đồ dễ cháy.'],
    28: ['Hợp thập', 'Hai đất cộng bằng mười: nhà đất, tích góp.', 'Hợp kho, tủ chứa. Chậm mà chắc.'],
    29: ['', 'Lửa đốt ra đất: thêm người, việc nhà cửa. Hết vận thì ì ạch.', 'Cho thêm ánh sáng, bớt đồ cũ.'],
    33: ['', 'Hai Lộc Tồn: sức bật lớn, tiếng cũng lớn.', 'Hợp chỗ tập, chỗ vận động. Không hợp chỗ cần yên.'],
    34: ['', 'Cây lớn cây nhỏ chen nhau. Sách nói hay thay đổi ý.', 'Việc quyết ở đây thì ghi ra giấy.'],
    35: ['', 'Cây đâm vào đất vàng. Sách nhắc ham lời lớn mà liều.', 'Giữ yên, đừng chất đồ cao dễ đổ.'],
    36: ['', 'Vàng đốn cây lớn. Sách nhắc trưởng nam, tay chân.', 'Đồ sắc nhọn cất gọn, lối đi để trống.'],
    37: ['Xuyên Tâm sát', 'Hai số cộng bằng mười nhưng vàng chém cây. Sách nhắc mất trộm, kiện cáo.', 'Khoá cửa nẻo, để ý ổ khoá và giấy tờ.'],
    38: ['Tam Bát vi bằng', 'Cặp Hà Đồ hành Mộc. Sách nhắc để ý trẻ nhỏ.', 'Bọc góc bàn, chặn cầu thang nếu có trẻ.'],
    39: ['Mộc Hỏa thông minh', 'Cây nuôi lửa: sáng dạ, học nhanh. Nóng tính cũng nhanh.', 'Hợp phòng học, xưởng sáng tác.'],
    44: ['', 'Hai Văn Khúc: chữ nghĩa, đi xa, giao thiệp.', 'Hợp bàn viết, góc đọc.'],
    45: ['', 'Cây đâm vào đất vàng, gió cuốn bụi.', 'Giữ sạch và yên, đừng để bừa.'],
    46: ['Hợp thập', 'Vàng tỉa cây. Cộng bằng mười nên đang vận vẫn dùng được.', 'Hợp việc sổ sách, cần kỷ luật.'],
    47: ['', 'Vàng tỉa cây nhỏ. Sách nhắc lời nói làm phật lòng chị em.', 'Dao kéo cất gọn, nói năng nhẹ tay.'],
    48: ['', 'Cây hút sức đất non. Sách nhắc trẻ nhỏ.', 'Phòng trẻ ở đây thì thêm đèn sáng, đồ đạc chắc chắn.'],
    49: ['Tứ Cửu vi hữu', 'Cặp Hà Đồ; cây nhỏ nuôi lửa nên cũng gọi là Mộc Hỏa thông minh.', 'Hợp học hành, vẽ vời, làm đẹp.'],
    55: ['Ngũ Hoàng trùng', 'Hai Ngũ Hoàng: vận 5 là vua, ngoài vận 5 sách dặn để yên.', 'Không khoan đục, không đặt máy chạy suốt ngày.'],
    56: ['', 'Đất vàng nuôi vàng. Sách nhắc người chủ nhà mệt mỏi.', 'Đừng ôm việc tới khuya ở góc này.'],
    57: ['', 'Đất vàng nuôi vàng non. Sách nhắc miệng, chuyện ăn uống.', 'Là bếp thì giữ sạch, xem hạn dùng thực phẩm.'],
    58: ['', 'Hai đất chồng nhau, nặng và chậm.', 'Bớt đồ nặng, giữ lối thoáng.'],
    59: ['', 'Lửa đốt thêm sức cho Ngũ Hoàng.', 'Tránh sơn đỏ, tránh thêm nguồn nhiệt nếu chọn được.'],
    66: ['', 'Hai Vũ Khúc: uy quyền, kỷ luật; quá thì cứng.', 'Hợp phòng làm việc của người lo việc chung.'],
    67: ['Giao Kiếm sát', 'Hai lưỡi vàng chạm nhau: tranh giành, va chạm.', 'Hợp chỗ tập võ, tập thể thao hơn là chỗ bàn chuyện nhà.'],
    68: ['', 'Đất sinh vàng, hai sao trắng: của cải, chức việc.', 'Chỗ tốt để làm việc hoặc tiếp khách.'],
    69: ['Hỏa thiêu Thiên Môn', 'Lửa nung vàng lớn. Sách nhắc cha con cãi nhau.', 'Bếp ở đây thì giữ thoáng; người lớn tuổi đừng ngủ sát bếp.'],
    77: ['', 'Hai Phá Quân: tài ăn nói, buôn bán; hết vận thì sách nhắc mất mát.', 'Hợp chỗ bán hàng. Khoá cửa cẩn thận.'],
    78: ['', 'Đất sinh vàng, trai gái trẻ gặp nhau: duyên mới, tiền bạc.', 'Hợp phòng người trẻ, chỗ tiếp khách.'],
    79: ['Cửu Thất hợp triệt', 'Lửa nung vàng non, sách dặn kỹ chuyện cháy.', 'Kiểm bếp, ổ điện, bình ga. Chỗ này nên có bình chữa cháy.'],
    88: ['', 'Hai Tả Phụ: nhà đất, tích góp, hiền lành.', 'Hợp két, tủ, phòng ngủ cần yên.'],
    89: ['', 'Lửa sinh đất: sách gắn với cưới hỏi, tin vui.', 'Hợp phòng khách, phòng ngủ vợ chồng.'],
    99: ['', 'Hai Hữu Bật: sáng, nổi tiếng, nhanh; quá thì nóng.', 'Hợp chỗ trưng bày, sáng tác. Đừng thêm đồ toả nhiệt.']
  };
  function capSao(a, b) { var x = CAP[Math.min(a, b) * 10 + Math.max(a, b)]; return { ten: x[0], y: x[1], dung: x[2], quanHe: sinhKhac(SAO_HANH[a], SAO_HANH[b]), haDo: Math.abs(a - b) === 5, hopThap: a + b === 10 && a !== 5, hanh: [SAO_HANH[a], SAO_HANH[b]] }; }
  Object.assign(K, { SAO_HANH: SAO_HANH, sinhKhac: sinhKhac, phuongNam: phuongNam, tatCa: tatCa, capSao: capSao });
})(XN, XN.hk);
(function () {
'use strict';
/* ===== Mệnh lý: khung "lớp học ông Đồ" dùng chung cho Bát Tự và Huyền Không. dung.mjs ghép vào menh-ly.js. ===== */
  var U = window.XNUI, d = U.d, H = U.H, nut = U.nut, GOC = U.GOC, $ = U.$, $$ = U.$$, hai = U.hai, so = U.so, ngan = U.ngan, hoa = U.hoa, sach = U.sach, chon = U.chon, bang = U.bang, hang = U.hang, moc = U.moc, canh = U.canh;
  var MH = ['moc', 'hoa', 'tho', 'kim', 'thuy'], HANH = XN.bt.HANH, MAU_H = ['#1f6b52', '#b3261a', '#f3b61f', '#e4e5dc', '#27466b'], CHU_H = ['#fdfdf9', '#fdfdf9', '#1b1a18', '#1b1a18', '#fdfdf9'], ANH_H = ['hanh-moc', 'hanh-hoa', 'hanh-tho', 'hanh-kim', 'hanh-thuy'];
  U.dung = U.dung || {};
  function mod(a, n) { return ((a % n) + n) % n; }
  function nhan(a, f) { return a.map(f).join(''); }
  function le(n, k) { return (k === undefined ? String(n) : n.toFixed(k)).replace('.', ','); }

  /* Sổ nhớ trên máy người xem (localStorage). Trình duyệt chặn thì thôi, công cụ vẫn chạy. */
  function nho(k, v) {
    try { if (v === undefined) return JSON.parse(localStorage.getItem('lichxua.' + k)); localStorage.setItem('lichxua.' + k, JSON.stringify(v)); return true; } catch (e) { return v === undefined ? null : false; }
  }

  /* Cụ đồ: hình + ô lời. `dang` là tên dáng trong cu-do/. */
  function cu(dang) { return '<span class="ml-cu"><img src="' + GOC + 'cu-do/cu-do-' + dang + '.svg" alt="" width="869" height="548" loading="lazy" decoding="async"></span>'; }
  function noi(dang, loi, lop) { return '<div class="ml-noi' + (lop ? ' ' + lop : '') + '">' + cu(dang) + '<div class="ml-loi">' + (loi.charAt(0) === '<' ? loi : '<p>' + loi + '</p>') + '</div></div>'; }
  function cauNho(t) { return '<p class="ml-nho"><b>Câu nhớ</b><span>' + t + '</span></p>'; }

  /* Thẻ "ông giảng ô này": bấm vào chữ, sao, ô nào thì hiện ở chân màn hình, không che mất bảng. */
  var the = null, tuDau = null;
  function dongThe() { if (the) { the.hidden = true; if (tuDau && d.contains(tuDau)) tuDau.focus({ preventScroll: true }); tuDau = null; } }
  function giang(tieu, than, dang) {
    if (!the) {
      the = d.createElement('aside'); the.className = 'ml-the'; the.setAttribute('role', 'region'); the.setAttribute('aria-label', 'Ông Đồ giảng'); d.body.appendChild(the);
      d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !the.hidden) dongThe(); });
    }
    if (d.activeElement && !the.contains(d.activeElement)) tuDau = d.activeElement;
    the.innerHTML = '<div class="ml-the-dau">' + cu(dang || 'day-tre') + '<h4 tabindex="-1">' + tieu + '</h4>' + nut + ' ml-dong" aria-label="Đóng">Đóng</button></div><div class="ml-the-than">' + than + '</div>';
    the.hidden = false; $('.ml-dong', the).onclick = dongThe; $('h4', the).focus({ preventScroll: true });
  }
  /* Mọi phần tử có data-g="loại:khoá" trong g đều bấm được để nghe giảng. tra(loại, khoá) trả [tiêu đề, nội dung, dáng]. */
  function ngheGiang(g, tra) {
    g.addEventListener('click', function (e) {
      var o = e.target.closest && e.target.closest('[data-g]'); if (!o || !g.contains(o)) return;
      var p = o.getAttribute('data-g').split(':'), r = tra(p[0], p[1], p[2]); if (r) { if (o.focus) o.focus({ preventScroll: true }); giang(r[0], r[1], r[2]); }
    });
    g.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target.getAttribute && e.target.getAttribute('data-g') && e.target.tagName.toLowerCase() !== 'button') { e.preventDefault(); e.target.dispatchEvent(new MouseEvent('click', { bubbles: true })); } });
  }

  /* Năm ngăn của công cụ. ds: [[khoá, nhãn, hàm dựng(ô)]]; ngăn nào mở mới dựng. */
  function nganKeo(g, ds, dau) {
    var da = {}, mo;
    g.classList.add('o', 'cc', 'ml'); g.innerHTML = '<div class="ml-ngan" role="tablist">' + nhan(ds, function (x) { return '<button type="button" role="tab" data-v="' + x[0] + '" aria-controls="ml-' + x[0] + '" id="mlt-' + x[0] + '">' + canh(x[3], 40, 40) + '<span>' + x[1] + '</span></button>'; }) + '</div>' + nhan(ds, function (x) { return '<section role="tabpanel" id="ml-' + x[0] + '" aria-labelledby="mlt-' + x[0] + '" hidden></section>'; });
    mo = function (k) {
      dongThe(); ds.forEach(function (x) { var c = x[0] === k, s = $('#ml-' + x[0], g), b = $('#mlt-' + x[0], g); s.hidden = !c; b.setAttribute('aria-selected', c); b.tabIndex = c ? 0 : -1; if (c && !da[k]) { da[k] = 1; x[2](s); } });
    };
    $$('.ml-ngan button', g).forEach(function (b, i, a) {
      b.onclick = function () { mo(b.dataset.v); if (g.getBoundingClientRect().top < -20) g.scrollIntoView({ block: 'start' }); };
      b.onkeydown = function (e) { var k = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (k) { var n = a[mod(i + k, a.length)]; n.focus(); mo(n.dataset.v); } };
    });
    mo(dau || ds[0][0]); return mo;
  }

  /* Bài giảng. ds: [{ten, dang, loi, than, sau (bảng đầy đủ), nho, thu: {hoi, chon, dung, giai}, gan (hàm gắn sự kiện)}]
     Hai lối xem: ông giảng từng bài, hoặc bày hết ra để tra. Lối nào thì nhớ lối đó cho lần sau. */
  function baiGiang(o, ds, ma, bai) {
    var lop = nho(ma + '.lop') || 'giang', i = Math.min(bai || 0, ds.length - 1);
    function ve(cuon) {
      o.innerHTML = '<div class="ml-loi-xem" role="group" aria-label="Cách xem">' + nut + (lop === 'giang' ? ' chon' : '') + '" data-l="giang" aria-pressed="' + (lop === 'giang') + '">Ông Đồ giảng từng bài</button>' + nut + (lop === 'het' ? ' chon' : '') + '" data-l="het" aria-pressed="' + (lop === 'het') + '">Bày hết ra để tra</button></div>' +
        (lop === 'giang' ? '<ol class="ml-buoc">' + nhan(ds, function (b, k) { return '<li><button type="button" data-b="' + k + '"' + (k === i ? ' aria-current="step"' : '') + '><b>' + (k + 1) + '</b><span>' + b.ten + '</span></button></li>'; }) + '</ol>' + motBai(ds[i]) : nhan(ds, function (b, k) { return '<section class="ml-bai-gon"><h3><span>' + (k + 1) + '</span>' + b.ten + '</h3><div>' + b.than + (b.sau || '') + '</div></section>'; }));
      $$('[data-l]', o).forEach(function (b) { b.onclick = function () { lop = b.dataset.l; nho(ma + '.lop', lop); ve(); }; });
      $$('[data-b]', o).forEach(function (b) { b.onclick = function () { i = so(b.dataset.b); ve(1); }; });
      if (lop === 'giang') { gan($('.ml-bai', o), ds[i]); var c = $('[aria-current]', o), hg = $('.ml-buoc', o); if (c) hg.scrollLeft = c.parentNode.offsetLeft - hg.clientWidth / 2 + c.offsetWidth / 2; } else $$('.ml-bai-gon', o).forEach(function (s, k) { gan(s, ds[k]); });
      $$('.ml-van', o).forEach(function (v) { var n = $('.ml-day', v); if (n) v.scrollLeft = n.offsetLeft - v.offsetLeft - v.clientWidth / 2 + n.offsetWidth / 2; });
      if (cuon) { var y = $('.ml-buoc', o).getBoundingClientRect(); if (y.top < 0 || y.top > innerHeight * .5) scrollBy({ top: y.top - 70, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); }
    }
    function motBai(b) {
      return '<article class="ml-bai"><header><span class="ml-so">Bài ' + (i + 1) + '</span><h3>' + b.ten + '</h3></header>' + noi(b.dang, b.loi) + '<div class="ml-than">' + b.than + '</div>' + (b.nho ? cauNho(b.nho) : '') +
        (b.sau ? '<details class="ml-sau"><summary>Bảng đầy đủ cho người muốn tra kỹ</summary>' + b.sau + '</details>' : '') + (b.thu ? '<div class="ml-thu"></div>' : '') +
        '<footer>' + (i ? nut + '" data-b="' + (i - 1) + '">Bài trước</button>' : '<span></span>') + (i < ds.length - 1 ? nut + ' chinh" data-b="' + (i + 1) + '">Sang bài ' + (i + 2) + ': ' + ds[i + 1].ten + '</button>' : '<span class="mo">Hết bài. Bạn học vậy là đủ mang ra dùng.</span>') + '</footer></article>';
    }
    function gan(s, b) { if (b.gan) b.gan(s); var t = $('.ml-thu', s); if (t) hoiThu(t, b.thu); }
    ve(); return { mo: function (k) { i = k; lop = 'giang'; ve(1); } };
  }
  function hoiThu(o, q, xong) {
    o.innerHTML = '<p class="ml-hoi"><b>Ông hỏi thử:</b> ' + q.hoi + '</p><div class="hang">' + nhan(q.chon, function (x, k) { return nut + '" data-k="' + k + '">' + x + '</button>'; }) + '</div><p class="ml-dap" role="status"></p>';
    $$('[data-k]', o).forEach(function (b) {
      b.onclick = function () {
        var k = so(b.dataset.k), dg = k === q.dung; $$('[data-k]', o).forEach(function (x) { x.disabled = true; if (so(x.dataset.k) === q.dung) x.classList.add('ml-dung'); }); if (!dg) b.classList.add('ml-sai');
        $('.ml-dap', o).innerHTML = '<b>' + (dg ? 'Đúng rồi.' : 'Chưa phải, là ' + q.chon[q.dung] + '.') + '</b> ' + q.giai; if (xong) xong(dg);
      };
    });
  }
  function tron(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function lay1(a) { return a[Math.floor(Math.random() * a.length)]; }
  /* Câu hỏi bốn lựa chọn: đáp án đúng + kho đáp án khác. */
  function cau(hoi, dung, kho, giai) { var a = tron(kho.filter(function (x) { return x !== dung; })).slice(0, 3); a = tron(a.concat(dung)); return { hoi: hoi, chon: a, dung: a.indexOf(dung), giai: giai }; }

  /* Ông đố: hỏi liên tiếp, đếm chuỗi đúng, nhớ kỷ lục trên máy. */
  function ongDo(o, ma, sinh, loi) {
    var chuoi = 0, ky = nho(ma + '.ky-luc') || 0, tong = 0, truoc = '';
    o.innerHTML = '<div class="ml-do"><div class="ml-do-cu">' + noi('dong-vien', loi) + '</div><p class="ml-diem"><span>Đúng liền: <b data-c>0</b></span><span>Dài nhất: <b data-k2>' + ky + '</b></span></p><div class="ml-do-cau"></div></div>';
    function hoi() {
      var q, n = 0; do { q = sinh(); } while (q.hoi === truoc && n++ < 8); truoc = q.hoi;
      hoiThu($('.ml-do-cau', o), q, function (dg) {
        tong++; chuoi = dg ? chuoi + 1 : 0; if (chuoi > ky) { ky = chuoi; nho(ma + '.ky-luc', ky); }
        $('[data-c]', o).textContent = chuoi; $('[data-k2]', o).textContent = ky;
        $('.ml-do-cu', o).innerHTML = noi(dg ? (chuoi >= 5 ? 'ngay-tot' : 'dong-vien') : 'khong-thay', dg ? (chuoi >= 10 ? 'Mười câu liền. Hay là bạn lên ngồi ghế ông, để ông xuống làm trò?' : chuoi >= 5 ? 'Chuỗi ' + chuoi + ' câu. Hồi trẻ tôi cũng chỉ được chừng này.' : lay1(['Được. Câu nữa nhé.', 'Nhớ dai đấy.', 'Chắc tay rồi, đi tiếp.'])) : lay1(['Không sao. Sai một lần nhớ lâu hơn đúng mười lần.', 'Tôi học chữ này cũng quên ba bận.', 'Đọc lại lời giải bên dưới, rồi mình đi câu khác.']));
        var b = d.createElement('div'); b.className = 'hang'; b.innerHTML = nut + ' chinh">Câu tiếp</button>'; $('.ml-do-cau', o).appendChild(b); $('.nut', b).onclick = hoi; $('.nut', b).focus({ preventScroll: true });
      });
    }
    hoi();
  }

  /* Sổ đã lưu: danh sách [{ten, du}] tối đa 20, mới nhất đứng đầu. */
  function soLuu(ma) {
    function doc() { var a = nho(ma + '.so'); return Array.isArray(a) ? a : []; }
    return {
      doc: doc,
      them: function (ten, du) { var a = doc().filter(function (x) { return x.ten !== ten; }); a.unshift({ ten: ten, du: du }); return nho(ma + '.so', a.slice(0, 300)); },
      bo: function (ten) { return nho(ma + '.so', doc().filter(function (x) { return x.ten !== ten; })); },
      ve: function (o, mo, nhanSo) {
        var a = doc(), t = this; o.hidden = !a.length; if (!a.length) { o.innerHTML = ''; return; }
        o.innerHTML = '<p class="ml-so-ten">' + nhanSo + '</p>' + (a.length > 8 ? '<label class="ml-tim">Tìm tên trong sổ<input type="search" autocomplete="off" placeholder="' + a.length + ' tên, gõ không dấu cũng được"></label>' : '') + '<ul>' + nhan(a, function (x, i) { return '<li><button type="button" data-mo="' + i + '">' + sach(x.ten) + '</button><button type="button" class="ml-xoa" data-bo="' + i + '" aria-label="Bỏ ' + sach(x.ten) + ' khỏi sổ">×</button></li>'; }) + '</ul>';
        var tim = $('.ml-tim input', o); function loc() { var q = tim ? khongDau(tim.value.trim()) : '', dem = 0; $$('li', o).forEach(function (l, i) { l.hidden = q ? khongDau(a[i].ten).indexOf(q) < 0 : ++dem > 8; }); } if (tim) { tim.oninput = loc; loc(); }
        $$('[data-mo]', o).forEach(function (b) { b.onclick = function () { mo(a[so(b.dataset.mo)]); }; });
        $$('[data-bo]', o).forEach(function (b) { b.onclick = function () { if (!b.dataset.chac) { b.dataset.chac = 1; b.textContent = 'Bỏ?'; setTimeout(function () { delete b.dataset.chac; b.textContent = '×'; }, 2600); return; } t.bo(a[so(b.dataset.bo)].ten); t.ve(o, mo, nhanSo); }; });
      }
    };
  }
  /* Hàng nút dưới kết quả: lưu vào sổ, tải ảnh, chép chữ, in. */
  /* Sao lưu mọi sổ trong máy (Bát Tự, Phi tinh, Tử Vi, quẻ, bản vẽ, tên thầy) ra một tệp, rồi nhập lại ở máy khác. */
  var CAC_SO = ['bat-tu.so', 'huyen-khong.so', 'tu-vi.so', 'gieo-que.so', 'lap-cuc.so'];
  function xuatSo() { var r = { loai: 'lichxua-so', ban: 1, so: {}, thay: nho('thay') || null }, n = 0; CAC_SO.forEach(function (k) { var a = nho(k); if (Array.isArray(a) && a.length) { r.so[k] = a; n += a.length; } }); if (n) { var t = new Date(); U.taiTep('so-lich-xua-' + t.getFullYear() + '-' + hai(t.getMonth() + 1) + '-' + hai(t.getDate()) + '.json', 'application/json', JSON.stringify(r)); } return n; }
  function nhapSo(chu) {
    var r = JSON.parse(chu), n = 0; if (!r || r.loai !== 'lichxua-so' || !r.so) throw 0;
    CAC_SO.forEach(function (k) {
      var moi = r.so[k], cu_ = nho(k); if (!Array.isArray(moi)) return; if (!Array.isArray(cu_)) cu_ = [];
      var co = {}; cu_.forEach(function (x) { co[x.ten] = JSON.stringify(x.du); });
      moi.forEach(function (x) { if (!x || typeof x.ten !== 'string' || !x.du || typeof x.du !== 'object') return; var t = x.ten.slice(0, 60); if (co[t] !== undefined) { if (co[t] === JSON.stringify(x.du)) return; var i = 2; while (co[t + ' (' + i + ')'] !== undefined) i++; t += ' (' + i + ')'; } co[t] = JSON.stringify(x.du); cu_.push({ ten: t, du: x.du }); n++; });
      if (!nho(k, cu_.slice(0, 300))) throw 1;
    });
    if (r.thay && typeof r.thay === 'object' && !nho('thay')) nho('thay', { ten: String(r.thay.ten || ''), nghe: String(r.thay.nghe || '') });
    return n;
  }
  /* Công cụ mở theo link: `doc` đọc phần sau dấu #. Dán link khác vào cùng trang thì tải lại; lập cái mới thì bỏ link cũ khỏi thanh địa chỉ. */
  function theoLink(doc) { window.addEventListener('hashchange', function () { if (doc(location.hash)) location.reload(); }); return doc(location.hash); }
  function boLink() { if (location.hash) try { history.replaceState(history.state, '', location.pathname + location.search); } catch (e) {} }
  function hangNut(o, c) {
    var th = nho('thay') || {}, du0 = c.du() || {}, goiY = function () { return typeof c.goiY === 'function' ? c.goiY() : c.goiY; };
    o.innerHTML = '<div class="ml-cat"><form class="ml-luu"><label>Đặt tên để lưu vào sổ<input name="ten" maxlength="60" autocomplete="off" placeholder="' + sach(goiY()) + '"></label>' + nut + ' chinh" data-luu>Lưu lại</button></form><div class="hang">' + nut + '" data-anh>Tải ảnh về</button>' + nut + '" data-chep>Chép chữ</button>' + (c.link ? nut + '" data-link>Chép link</button>' : '') + nut + '" data-in>In ra giấy</button></div>' + (c.link ? '<p class="mo">' + c.link.loi + ' Phần sau dấu # không gửi lên máy chủ, nhưng ai có link thì mở xem được.</p>' : '') + '<p class="mo ml-bao" role="status">Sổ nằm trong trình duyệt này, không gửi đi đâu. Xoá dữ liệu trình duyệt thì sổ mất.</p>' +
      '<details class="ml-sau ml-in-ky"><summary>Bản in có tên thầy và lời luận</summary><div class="mau"><label>Tên thầy, tên phòng xem<input data-thay="ten" maxlength="80" autocomplete="off"></label><label>Điện thoại, địa chỉ<input data-thay="nghe" maxlength="120" autocomplete="off"></label><label class="rong">Lời luận cho lá này<textarea data-ghi rows="5" maxlength="6000" placeholder="Viết ở đây, chữ hiện ở cuối bản in khổ A4"></textarea></label></div><p class="mo">Tên thầy được nhớ cho lần sau. Lời luận đi theo hồ sơ khi bạn bấm Lưu lại.</p></details>' +
      '<details class="ml-sau ml-sao-luu"><summary>Sao lưu sổ, chuyển sang máy khác</summary><p>Một tệp chứa hết các sổ đã lưu ở Bát Tự, Phi tinh, Tử Vi, Gieo quẻ và Bản vẽ. Cất tệp ở chỗ riêng vì trong đó có tên và ngày sinh.</p><div class="hang">' + nut + '" data-xuat>Xuất tệp sao lưu</button><label class="nut ml-tep">Nhập tệp<input type="file" accept=".json,application/json"></label></div></details></div>';
    var ghi = $('[data-ghi]', o); ghi.value = du0.ghi || ''; $$('[data-thay]', o).forEach(function (i) { i.value = th[i.dataset.thay] || ''; i.oninput = function () { th[i.dataset.thay] = i.value; nho('thay', th); }; });
    if (du0.ghi) $('.ml-in-ky', o).open = true;
    ghi.oninput = function () { if (c.ghi) c.ghi(ghi.value); };
    $('[data-xuat]', o).onclick = function () { var n = xuatSo(); bao.textContent = n ? 'Đã xuất ' + n + ' hồ sơ ra một tệp.' : 'Sổ còn trống, chưa có gì để xuất.'; };
    $('.ml-tep input', o).onchange = function () { var t = this.files[0], ip = this; if (!t) return; t.text().then(function (s) { var n = nhapSo(s); bao.textContent = n ? 'Đã thêm ' + n + ' hồ sơ vào sổ. Hồ sơ cũ vẫn còn nguyên.' : 'Tệp này không có hồ sơ nào mới.'; c.sau(); }).catch(function () { bao.textContent = 'Tệp này không phải sổ của Lịch Xưa, hoặc trình duyệt đang chặn ghi nhớ.'; }).then(function () { ip.value = ''; }); };
    var bao = $('.ml-bao', o), f = $('form', o);
    f.onsubmit = function (e) { e.preventDefault(); var t = f.ten.value.trim() || goiY(); bao.textContent = c.so.them(t, ghi.value.trim() ? Object.assign({}, c.du(), { ghi: ghi.value.trim() }) : boGhi(c.du())) ? 'Đã ghi “' + t + '” vào sổ. Lần sau mở trang, ông Đồ để sẵn ở đầu bài.' : 'Trình duyệt đang chặn ghi nhớ, nên chưa lưu được. Bạn tải ảnh về vậy.'; c.sau(); };
    $('[data-luu]', o).type = 'submit';
    if (c.link) $('[data-link]', o).onclick = function () { U.chep(this, location.href.split('#')[0] + c.link.duoi()); };
    $('[data-chep]', o).onclick = function () { U.chep(this, c.chu()); };
    $('[data-anh]', o).onclick = function () { var b = this, cu_ = b.textContent; b.disabled = true; b.textContent = 'Đang vẽ…'; c.anh().then(function (cv) { return new Promise(function (ok) { cv.toBlob(ok, 'image/png'); }); }).then(function (bl) { U.taiTep(c.tep(), 'image/png', bl); bao.textContent = 'Ảnh đã tải về máy, đặt tên ' + c.tep() + '.'; }).catch(function () { bao.textContent = 'Chưa vẽ được ảnh. Bạn thử lại một lần nữa.'; }).then(function () { b.disabled = false; b.textContent = cu_; }); };
    $('[data-in]', o).onclick = function () { inGiay(c.giay(), { thay: th, ghi: ghi.value.trim(), phep: c.phep ? c.phep() : '' }); };
  }
  function boGhi(x) { var r = Object.assign({}, x); delete r.ghi; return r; }
  function inGiay(html, k) {
    k = k || {}; var t = k.thay || {}, n = new Date(), o = d.createElement('div'); o.className = 'ml-giay than-bai cc ml';
    o.innerHTML = (t.ten || t.nghe ? '<div class="ml-thay"><b>' + sach(t.ten || '') + '</b><span>' + sach(t.nghe || '') + '</span></div>' : '') + html + '<section class="ml-luan"><h3>Lời luận</h3>' + (k.ghi ? k.ghi.split(/\n+/).map(function (x) { return '<p>' + sach(x) + '</p>'; }).join('') : '<div class="ml-dong-ke"></div>') + '</section>' + (k.phep ? '<p class="ml-phep"><b>Phép tính:</b> ' + k.phep + '</p>' : '') + '<p class="ml-phep">In ngày ' + n.getDate() + '/' + (n.getMonth() + 1) + '/' + n.getFullYear() + '.</p>'; d.body.appendChild(o); d.body.classList.add('ml-in');
    function xong() { d.body.classList.remove('ml-in'); o.remove(); removeEventListener('afterprint', xong); } addEventListener('afterprint', xong); print();
  }

  /* ---------- Vẽ canvas cho ảnh tải về ---------- */
  function giayVe(w, h) {
    var c = d.createElement('canvas'), x; c.width = w; c.height = h; x = c.getContext('2d'); x.fillStyle = '#fdfdf9'; x.fillRect(0, 0, w, h); x.textBaseline = 'alphabetic'; x.lineJoin = 'round';
    function khung(a, b, ww, hh, day, mau, nen) { if (nen) { x.fillStyle = nen; x.fillRect(a, b, ww, hh); } x.strokeStyle = mau || '#1b1a18'; x.lineWidth = day; x.beginPath(); [[a, b + 2], [a + ww * .33, b - 1], [a + ww * .7, b + 2], [a + ww, b], [a + ww - 2, b + hh * .4], [a + ww + 1, b + hh], [a + ww * .6, b + hh + 2], [a + ww * .2, b + hh - 1], [a, b + hh], [a + 2, b + hh * .5]].forEach(function (p, i) { x[i ? 'lineTo' : 'moveTo'](p[0], p[1]); }); x.closePath(); x.stroke(); }
    function chu(t, a, b, co, mau, can, rong, dam, font) { x.textAlign = can || 'left'; x.fillStyle = mau || '#1b1a18'; do { x.font = (dam || 800) + ' ' + co + 'px ' + (font || 'Phudu') + ', "Be Vietnam Pro", sans-serif'; co -= 2; } while (rong && x.measureText(t).width > rong && co > 14); x.fillText(t, a, b); return co + 2; }
    function doan(t, a, b, co, rong, cach, mau) { x.textAlign = 'left'; x.fillStyle = mau || '#403d37'; x.font = '500 ' + co + 'px "Be Vietnam Pro", sans-serif'; var l = ''; t.split(' ').forEach(function (w_) { var n = l ? l + ' ' + w_ : w_; if (x.measureText(n).width > rong && l) { x.fillText(l, a, b); b += cach; l = w_; } else l = n; }); if (l) { x.fillText(l, a, b); b += cach; } return b; }
    khung(22, 22, w - 44, h - 44, 14); khung(44, 44, w - 88, h - 88, 4, '#b3261a');
    return { c: c, x: x, khung: khung, chu: chu, doan: doan };
  }
  function choChu() { return d.fonts && d.fonts.load ? Promise.all([d.fonts.load('800 60px Phudu', 'Giáp'), d.fonts.load('500 24px "Be Vietnam Pro"', 'Giáp')]).catch(function () {}) : Promise.resolve(); }

  /* Ô tìm trong sổ tra: gõ có dấu hay không dấu đều được. */
  function khongDau(s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd'); }
  function soTra(o, muc, loi) {
    o.innerHTML = noi('may-tinh', loi) + '<label class="ml-tim">Tìm trong sổ<input type="search" placeholder="Gõ một chữ, có dấu hay không dấu đều được" autocomplete="off"></label><p class="mo" role="status"></p>' + nhan(muc, function (m, i) { return '<details class="ml-muc"' + (i ? '' : ' open') + '><summary>' + m[0] + '</summary><div>' + m[1] + '</div></details>'; });
    var ip = $('input', o), bao = $('[role=status]', o), the_ = $$('.ml-muc', o); the_.forEach(function (s, i) { if (muc[i][2]) muc[i][2](s); });
    ip.oninput = function () {
      var q = khongDau(ip.value.trim()), dem = 0;
      the_.forEach(function (s, i) {
        var co = 0; $$('[data-tim],tbody tr', s).forEach(function (r) { var h = !q || khongDau((r.getAttribute('data-tim') || '') + ' ' + r.textContent).indexOf(q) >= 0; r.classList.toggle('ml-an', !h); if (h) co++; });
        s.hidden = !!q && !co; s.open = q ? !!co : !i; dem += co;
      });
      bao.textContent = !q ? '' : dem ? 'Có ' + dem + ' dòng khớp.' : 'Sổ của tôi chưa ghi chữ này. Bạn thử gõ ngắn lại xem.';
    };
  }

  function anhTep(p) { return fetch(GOC + p).then(function (r) { if (!r.ok) throw 0; return r.text(); }).then(function (s) { var v = /viewBox="([^"]+)"/.exec(s)[1].split(/[\s,]+/).map(Number); s = s.replace(/<svg([^>]*)>/, function (m, a) { return '<svg' + a.replace(/\s(width|height)="[^"]*"/g, '') + ' width="' + v[2] + '" height="' + v[3] + '">'; }); return new Promise(function (ok) { var i = new Image(); i.onload = function () { i.tl = v[2] / v[3]; ok(i); }; i.onerror = function () { ok(null); }; i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s); }); }).catch(function () { return null; }); }
  U.ml = { mod: mod, nhan: nhan, le: le, nho: nho, cu: cu, noi: noi, cauNho: cauNho, giang: giang, dongThe: dongThe, ngheGiang: ngheGiang, nganKeo: nganKeo, soLuu: soLuu, hangNut: hangNut, theoLink: theoLink, boLink: boLink, inGiay: inGiay, giayVe: giayVe, choChu: choChu, khongDau: khongDau, soTra: soTra, anhTep: anhTep, anhCu: anhCu, MH: MH, HANH: HANH, MAU_H: MAU_H, CHU_H: CHU_H };
  function anhCu(dang) { return anhTep('cu-do/cu-do-' + dang + '.svg'); }

/* ===== Bát Tự: lá số, tám bài giảng, hôm nay, so hai người, sổ tra, ông đố. dung.mjs ghép vào menh-ly.js. ===== */
  var B = XN.bt, CAN = XN.CAN, CHI = XN.CHI;
  var TINH_THANH = [['105.85', 'Hà Nội'], ['106.68', 'Hải Phòng'], ['106.76', 'Lạng Sơn'], ['103.02', 'Điện Biên'], ['105.68', 'Vinh'], ['107.59', 'Huế'], ['108.22', 'Đà Nẵng'], ['109.22', 'Quy Nhơn'], ['109.19', 'Nha Trang'], ['108.05', 'Buôn Ma Thuột'], ['108.44', 'Đà Lạt'], ['106.70', 'TP. Hồ Chí Minh'], ['105.78', 'Cần Thơ'], ['105.44', 'Long Xuyên'], ['105.15', 'Cà Mau']];
  var CON_CHI = ['chuột', 'trâu', 'hổ', 'mèo', 'rồng', 'rắn', 'ngựa', 'dê', 'khỉ', 'gà', 'chó', 'lợn'], TEP_CHI = ['chuot', 'trau', 'ho', 'meo', 'rong', 'ran', 'ngua', 'de', 'khi', 'ga', 'cho', 'lon'];
  var CUNG_TRU = [['Năm', 'gốc gác, ông bà'], ['Tháng', 'cha mẹ, nếp nhà, nghề'], ['Ngày', 'bản thân, bạn đời'], ['Giờ', 'con cái, tuổi già']];
  /* Mười can: hình, ví von, tính, chỗ cần để ý, việc hay thử */
  var CAN_Y = [
    ['cay-da', 'cây cổ thụ', 'Thẳng, chịu khó vươn lên, đã nhận lời thì giữ.', 'Ít chịu cong, nên gió lớn dễ mệt.', 'Việc gì định làm lâu dài thì dành buổi đầu cho phần gốc: đọc kỹ, hỏi kỹ, rồi hãy vươn.'],
    ['gian-muop', 'giàn dây leo', 'Mềm, khéo, biết tìm chỗ bám để đi lên.', 'Dựa nhiều quá thì quên mất mình đang muốn gì.', 'Trước khi hỏi ý mọi người, viết ra một dòng: tự mình, mình muốn thế nào.'],
    ['mat-troi', 'mặt trời', 'Rộng rãi, ấm, có mặt ở đâu là chỗ đó sáng.', 'Chiếu khắp nơi thì cũng có lúc cạn.', 'Mỗi tuần chừa một buổi không hẹn ai. Mặt trời cũng phải lặn.'],
    ['den-dau', 'ngọn đèn', 'Tinh ý, tập trung, soi được chỗ người khác bỏ qua.', 'Gió nhẹ cũng chao: hay nghĩ ngợi về lời người khác.', 'Việc khó thì làm vào giờ yên nhất trong ngày. Đèn sáng nhất lúc đêm lặng.'],
    ['nui-non', 'ngọn núi', 'Vững, đáng tin, ai cũng muốn tựa.', 'Chậm đổi ý, có khi người ta chờ mỏi cổ.', 'Khi chưa muốn đổi thì nói rõ bao giờ trả lời. Núi đứng yên được, người chờ thì không.'],
    ['dong-lua', 'thửa ruộng', 'Hiền, chịu thương chịu khó, nuôi được nhiều thứ.', 'Ai gieo gì cũng nhận, thành ra ôm việc.', 'Tập từ chối một việc nhỏ mỗi tuần. Ruộng cũng cần vụ nghỉ.'],
    ['cai-cuoc', 'sắt trong lò rèn', 'Cứng cỏi, dứt khoát, thấy trái là nói.', 'Lời nói ra bén hơn mình tưởng.', 'Câu góp ý nào định nói ngay, để qua một ấm trà rồi nói. Ý vẫn vậy mà dễ nghe hơn.'],
    ['chuong-chua', 'đồ kim hoàn', 'Kỹ tính, chuộng cái đẹp, làm ra thứ tinh tươm.', 'Khó hài lòng, nhất là với chính mình.', 'Đặt sẵn mức “vậy là xong” trước khi bắt tay, rồi dừng đúng mức ấy.'],
    ['thuyen-nan', 'sông lớn', 'Phóng khoáng, nhanh trí, thích đi xa.', 'Chảy nhiều nhánh thì nhánh nào cũng cạn.', 'Chọn một dòng chính cho mỗi quý. Các nhánh khác ghi vào sổ, để đó.'],
    ['mua-xuan', 'mưa móc', 'Nhẹ nhàng, thấm sâu, hiểu người.', 'Giữ trong lòng nhiều quá, ngoài mặt vẫn bảo không sao.', 'Có chuyện thì nói sớm khi nó còn bằng hạt mưa.']
  ];
  /* Năm nhóm thập thần, theo vai trong nhà. Chỉ số = khoảng cách hành so với nhật chủ. */
  var NHOM = [
    { t: 'Tỷ Kiếp', vai: 'Anh em, bạn đồng vai', y: 'Cùng hành với bạn. Sức mình, bạn bè, người ngang hàng.', nhieu: 'Hợp làm chung với người ngang vai, miễn chia phần cho rõ từ đầu. Chuyện tiền nong anh em, viết ra giấy cho khoẻ.', it: 'Bạn quen tự xoay. Thử nhờ một người bạn cùng làm một việc trong tuần này, xem có nhẹ hơn không.', ngay: 'Ngày hợp gặp bạn ngang vai, cùng làm một việc. Cẩn thận chuyện hơn thua lặt vặt.', cu: 'giup-tra-lich' },
    { t: 'Thực Thương', vai: 'Thứ mình làm ra', y: 'Hành do bạn sinh ra. Lời nói, tay nghề, sáng tác, con cái.', nhieu: 'Ý nhiều, tay nhanh. Chọn một thứ làm cho xong rồi hãy mở thứ mới, và nhớ ngủ đủ.', it: 'Có ý hay mà để trong bụng. Thử viết, nấu, vẽ hoặc kể ra mỗi tuần một thứ, xấu cũng được.', ngay: 'Ngày hợp viết, nói, nấu nướng, bày ra cái mới. Lời nói đi nhanh, nhớ thắng.', cu: 'viet-cau-doi' },
    { t: 'Tài', vai: 'Thứ mình quản', y: 'Hành bị bạn khắc. Tiền của, việc cần sắp xếp, tính toán.', nhieu: 'Nhiều mối để quản. Sổ thu chi nên có thật, đừng để trong đầu.', it: 'Không ham quản tiền cũng chẳng sao, nhưng nên có một cách tự động để dành, khỏi phải nhớ.', ngay: 'Ngày hợp xem sổ thu chi, dọn kho, chốt giá. Mua lớn thì ngủ một đêm rồi quyết.', cu: 'di-cho' },
    { t: 'Quan Sát', vai: 'Khuôn phép đặt lên mình', y: 'Hành khắc bạn. Kỷ luật, cấp trên, luật lệ, trách nhiệm.', nhieu: 'Trách nhiệm dồn nhiều. Phân ra việc nào thật sự của mình, việc nào mình đang gánh hộ.', it: 'Không ai thúc thì dễ thả trôi. Tự đặt hạn, rồi nói hạn đó cho một người khác nghe.', ngay: 'Ngày hợp làm giấy tờ, việc có hạn, việc với cấp trên. Đừng nhận thêm việc chỉ vì ngại.', cu: 'chi-duong' },
    { t: 'Ấn', vai: 'Người nâng đỡ mình', y: 'Hành sinh ra bạn. Mẹ, thầy, sách vở, chỗ dựa.', nhieu: 'Được đỡ nhiều, học nhanh. Coi chừng học mãi mà chưa làm: học xong một chương thì dùng thử ngay.', it: 'Hay tự mò. Tìm một người đi trước để hỏi, một buổi trà là đủ bớt một năm loanh quanh.', ngay: 'Ngày hợp học, đọc, hỏi người đi trước, về thăm mẹ. Đừng nghĩ quá lâu mà quên làm.', cu: 'day-tre' }
  ];
  var THAN_Y = {
    'Tỷ Kiên': 'Cùng hành, cùng âm dương. Bạn ngang vai, sức mình, tính độc lập.', 'Kiếp Tài': 'Cùng hành, khác âm dương. Xông xáo, hào phóng, hay chung tay mà cũng hay tranh phần.',
    'Thực Thần': 'Mình sinh ra, cùng âm dương. Ăn uống, tay nghề, sáng tác thong thả.', 'Thương Quan': 'Mình sinh ra, khác âm dương. Lanh lợi, nói hay, không ưa khuôn phép.',
    'Thiên Tài': 'Mình khắc, cùng âm dương. Của đến từ buôn bán, giao thiệp, dịp may.', 'Chính Tài': 'Mình khắc, khác âm dương. Của làm ra đều tay, tiết kiệm, chắc chắn.',
    'Thất Sát': 'Khắc mình, cùng âm dương. Áp lực, gan dạ, việc khó. Biết dùng thì thành sức bật.', 'Chính Quan': 'Khắc mình, khác âm dương. Kỷ cương, danh phận, việc có trên có dưới.',
    'Thiên Ấn': 'Sinh ra mình, cùng âm dương. Học lối riêng, trực giác, nghề lạ.', 'Chính Ấn': 'Sinh ra mình, khác âm dương. Mẹ, thầy, bằng cấp, chỗ dựa hiền.', 'Nhật chủ': 'Chính là bạn. Mọi chữ khác được gọi tên bằng cách so với chữ này.'
  };
  var TS_Y = ['mới sinh, khoẻ dần', 'tắm gội, còn non, dễ đổi', 'đội mũ, bước vào đời', 'đi làm, tự lo được', 'mạnh nhất', 'bắt đầu chậm lại', 'mệt, cần nghỉ', 'lặng, hết sức', 'cất vào kho', 'dứt cũ', 'tượng hình', 'nuôi trong bụng'];
  var KIEU = { hop: ['hợp', 'vua', '#1f6b52'], xung: ['xung', 'xau', '#b3261a'], hinh: ['hình', 'vua', '#7a4a2a'], hai: ['hại', 'vua', '#6d4a86'], pha: ['phá', 'vua', '#77736a'] };
  var LOAI_Y = {
    'Can hợp': 'Hai can cách nhau năm bậc thì hút nhau. Sách coi như gặp bạn hợp tính.', 'Can xung': 'Hai can chỏi nhau trực diện: ý này đấu ý kia.',
    'Lục hợp': 'Hai chi bắt cặp. Êm, dễ gần, có khi níu nhau.', 'Tam hợp': 'Đủ ba chi thành một hành, sức mạnh dồn về một phía.', 'Bán hợp': 'Có hai trong ba chi của bộ tam hợp, sức hợp một phần.', 'Tam hội': 'Ba chi cùng một mùa, khí của hành ấy rất đậm.',
    'Lục xung': 'Hai chi đối mặt trên vòng tròn. Động, đổi chỗ, đổi việc. Động không có nghĩa là xấu.', 'Lục hại': 'Hai chi làm lỡ nhau, hay hiểu lầm chuyện nhỏ.', 'Hình': 'Cọ xát, tự làm khó nhau. Biết thì nói thẳng cho nhanh.', 'Tự hình': 'Hai chi giống nhau cùng nóng. Sách nói tự mình làm khổ mình.', 'Phá': 'Sứt mẻ nhẹ. Nhiều sách bỏ qua không xét.'
  };
  function gioPhut(p) { return hai(Math.floor(p / 60)) + ':' + hai(p % 60); }
  function amD(c) { return (c % 2 ? 'âm ' : 'dương ') + B.hanhCan(c); }
  function eCan(c) { return Math.floor(c / 2); }
  function eChi(h) { return eCan(B.TANG[h][0]); }
  function thanNhom(nhat, c) { return mod(eCan(c) - eCan(nhat), 5); }
  function anhChi(h, w) { return '<img src="' + GOC + 'tranh/' + TEP_CHI[h] + '.svg" alt="" width="' + w + '" height="' + Math.round(w * .8) + '" loading="lazy">'; }
  function chuNh(e, t) { return '<span class="ml-chip nh-' + MH[e] + '">' + t + '</span>'; }
  function gioChi(h) { var a = mod(h * 2 - 1, 24); return a + ' đến ' + (a + 2) % 24 + ' giờ'; }

  /* ----- Các hình vẽ ----- */
  function cuc(r, g, x, y) { var a = (g - 90) * Math.PI / 180; return [le1((x || 0) + r * Math.cos(a)), le1((y || 0) + r * Math.sin(a))]; }
  function le1(n) { return Math.round(n * 10) / 10; }
  function quat(r1, r2, a, b) { var p = cuc(r2, a), q = cuc(r2, b), s = cuc(r1, b), t = cuc(r1, a), l = b - a > 180 ? 1 : 0; return 'M' + p + 'A' + r2 + ' ' + r2 + ' 0 ' + l + ' 1 ' + q + 'L' + s + 'A' + r1 + ' ' + r1 + ' 0 ' + l + ' 0 ' + t + 'Z'; }
  /* Bài 1: vòng mười hai tháng tiết khí, kim chỉ chỗ Mặt Trời lúc sinh */
  function vongTiet(kd, th) {
    var s = ''; for (var i = 0; i < 12; i++) { var a = i * 30, h = mod(i + 2, 12), e = eChi(h), p = cuc(112, a + 15), q = cuc(150, a); s += '<path d="' + quat(88, 136, a, a + 30) + '" fill="' + (i === th ? MAU_H[e] : '#fdfdf9') + '" stroke="#1b1a18" stroke-width="3"/><text x="' + p[0] + '" y="' + (p[1] + 6) + '" fill="' + (i === th ? CHU_H[e] : '#1b1a18') + '" class="ml-sv-dam">' + CHI[h] + '</text><text x="' + q[0] + '" y="' + (q[1] + 4) + '" class="ml-sv-nho" transform="rotate(' + (a > 90 && a < 270 ? a + 180 : a) + ' ' + q + ')">' + B.TIET[i] + '</text>'; }
    var k = mod(kd - 315, 360), z = cuc(84, k);
    return '<svg class="ml-svg" viewBox="-172 -172 344 344" role="img" aria-label="Vòng mười hai tháng tiết khí, lúc sinh ở tháng ' + CHI[mod(th + 2, 12)] + '">' + s + '<path d="M0 0L' + z + '" stroke="#b3261a" stroke-width="6"/><circle cx="' + z[0] + '" cy="' + z[1] + '" r="13" fill="#f3b61f" stroke="#1b1a18" stroke-width="3.5"/><circle r="30" fill="#1b1a18"/><text y="5" fill="#f3b61f" class="ml-sv-dam">sinh</text></svg>';
  }
  /* Bài 3: năm hành thành vòng, nút to nhỏ theo sức nặng; mũi tên đen là sinh, nét đỏ là khắc */
  function nguGiac(sau, eN) {
    var max = Math.max.apply(null, sau), R = 112, s = '<defs><marker id="ml-mt" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#1b1a18"/></marker><marker id="ml-md" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#b3261a"/></marker></defs>', bk = sau.map(function (v) { return 25 + 27 * v / max; }), P = [0, 1, 2, 3, 4].map(function (i) { return cuc(R, i * 72); });
    function noi_(i, j, mau, m, day) { var a = P[i], b = P[j], L = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]; return '<path d="M' + le1(a[0] + u[0] * (bk[i] + 4)) + ' ' + le1(a[1] + u[1] * (bk[i] + 4)) + 'L' + le1(b[0] - u[0] * (bk[j] + 6)) + ' ' + le1(b[1] - u[1] * (bk[j] + 6)) + '" stroke="' + mau + '" stroke-width="' + day + '" marker-end="url(#' + m + ')" fill="none"/>'; }
    for (var i = 0; i < 5; i++) s += noi_(i, (i + 2) % 5, '#b3261a', 'ml-md', 2.6) + noi_(i, (i + 1) % 5, '#1b1a18', 'ml-mt', 5);
    for (i = 0; i < 5; i++) s += '<g data-g="hanh:' + i + '" tabindex="0" role="button" aria-label="Hành ' + HANH[i] + '">' + (i === eN ? '<circle cx="' + P[i][0] + '" cy="' + P[i][1] + '" r="' + (bk[i] + 7) + '" fill="none" stroke="#b3261a" stroke-width="4" stroke-dasharray="9 6"/>' : '') + '<circle cx="' + P[i][0] + '" cy="' + P[i][1] + '" r="' + le1(bk[i]) + '" fill="' + MAU_H[i] + '" stroke="#1b1a18" stroke-width="4"/><text x="' + P[i][0] + '" y="' + (P[i][1] + 1) + '" fill="' + CHU_H[i] + '" class="ml-sv-dam">' + HANH[i] + '</text><text x="' + P[i][0] + '" y="' + (P[i][1] + 17) + '" fill="' + CHU_H[i] + '" class="ml-sv-nho">' + le(sau[i]) + '</text></g>';
    return '<svg class="ml-svg" viewBox="-180 -180 360 350" role="group" aria-label="Năm hành trong lá số">' + s + '</svg>';
  }
  /* Bài 5: cân đòn */
  function canDon(tro) {
    var g = Math.max(-13, Math.min(13, (0.5 - tro) * 44)), t = Math.round(tro * 100), r = g * Math.PI / 180, L = 118, ax = -L * Math.cos(r), ay = -96 - L * Math.sin(r), bx = L * Math.cos(r), by = -96 + L * Math.sin(r);
    function dia(x, y, mau, ch, so_, tenN) { return '<path d="M' + le1(x) + ' ' + le1(y) + 'l-42 70M' + le1(x) + ' ' + le1(y) + 'l42 70" stroke="#1b1a18" stroke-width="3"/><path d="M' + le1(x - 54) + ' ' + le1(y + 70) + 'h108q-10 28-54 28t-54-28z" fill="' + mau + '" stroke="#1b1a18" stroke-width="4"/><text x="' + le1(x) + '" y="' + le1(y + 60) + '" class="ml-sv-to" fill="#1b1a18">' + so_ + '%</text><text x="' + le1(x) + '" y="' + le1(y + 90) + '" class="ml-sv-dam" fill="' + ch + '">' + tenN + '</text>'; }
    return '<svg class="ml-svg ml-rong" viewBox="-190 -150 380 220" role="img" aria-label="Cân: nâng đỡ ' + t + ' phần trăm, hao bớt ' + (100 - t) + ' phần trăm"><path d="M-6 52L-5-96H5L6 52Z" fill="#7a4a2a" stroke="#1b1a18" stroke-width="4"/><path d="M-52 64q52-26 104 0z" fill="#1b1a18"/><path d="M' + le1(ax) + ' ' + le1(ay) + 'L' + le1(bx) + ' ' + le1(by) + '" stroke="#1b1a18" stroke-width="10" stroke-linecap="round"/><circle cy="-96" r="11" fill="#f3b61f" stroke="#1b1a18" stroke-width="4"/>' + dia(ax, ay, '#1f6b52', '#fff', t, 'Nâng đỡ') + dia(bx, by, '#b3261a', '#fff', 100 - t, 'Hao bớt') + '</svg>';
  }
  /* Bài 6: vòng mười hai chi, dây nối giữa các chi có trong lá số */
  function vongChi(tru, q) {
    var s = '', co = {}; tru.forEach(function (t) { (co[t.chi] = co[t.chi] || []).push(t.ten); });
    q.filter(function (x) { return x.tang === 'chi'; }).forEach(function (x, n) {
      var c = x.o.map(function (i) { return tru[i].chi; }).filter(function (v, i, a) { return a.indexOf(v) === i; }), m = KIEU[x.kieu][2], p = c.map(function (h) { return cuc(86, h * 30); });
      if (c.length > 2) s = '<path d="M' + p.join('L') + 'Z" fill="' + MAU_H[HANH.indexOf(x.hanh)] + '" fill-opacity=".28" stroke="' + m + '" stroke-width="5"/>' + s; else if (c.length === 2) { var l = (n % 3 - 1) * 9; s += '<path d="M' + p[0] + 'Q' + l + ' ' + l + ' ' + p[1] + '" fill="none" stroke="' + m + '" stroke-width="' + (x.kieu === 'xung' || x.kieu === 'hop' ? 6 : 3.4) + '"' + (x.kieu === 'hop' || x.kieu === 'xung' ? '' : ' stroke-dasharray="8 6"') + '/>'; }
    });
    for (var h = 0; h < 12; h++) { var p = cuc(112, h * 30), e = eChi(h), c = co[h]; s += '<g data-g="chi:' + h + '" tabindex="0" role="button" aria-label="Chi ' + CHI[h] + '"><circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (c ? 27 : 19) + '" fill="' + (c ? MAU_H[e] : '#fdfdf9') + '" stroke="#1b1a18" stroke-width="' + (c ? 4 : 2.6) + '"/><text x="' + p[0] + '" y="' + (p[1] + (c ? c.length > 1 ? -4 : 1 : 5)) + '" fill="' + (c ? CHU_H[e] : '#1b1a18') + '" class="' + (c ? 'ml-sv-dam' : 'ml-sv-nho') + '">' + CHI[h] + '</text>' + (c ? c.map(function (t, k) { return '<text x="' + p[0] + '" y="' + (p[1] + (c.length > 1 ? 7 : 14) + k * 10) + '" fill="' + CHU_H[e] + '" class="ml-sv-ti">' + t.toLowerCase() + '</text>'; }).slice(0, 2).join('') : '') + '</g>'; }
    return '<svg class="ml-svg" viewBox="-148 -148 296 296" role="group" aria-label="Vòng mười hai chi">' + s + '</svg>';
  }

  /* ----- Bốn trụ, vẽ như bốn bức liễn ----- */
  function lien(r, i) {
    var t = r.tru[i], eh = eChi(t.chi);
    return '<div class="ml-lien' + (i === 2 ? ' ml-minh' : '') + '"><p class="ml-lien-ten"><b>' + t.ten + '</b><small>' + CUNG_TRU[i][1] + '</small></p>' +
      '<button type="button" class="ml-lien-than" data-g="than:' + t.than + '">' + t.than + '</button>' +
      '<button type="button" class="ml-chu nh-' + MH[eCan(t.can)] + '" data-g="can:' + t.can + ':' + i + '"><b>' + CAN[t.can] + '</b><small>' + amD(t.can) + '</small></button>' +
      '<button type="button" class="ml-chu nh-' + MH[eh] + '" data-g="chi:' + t.chi + ':' + i + '">' + anhChi(t.chi, 54) + '<b>' + CHI[t.chi] + '</b><small>' + HANH[eh] + '</small></button>' +
      '<div class="ml-tang">' + nhan(t.tang, function (x) { return '<button type="button" data-g="tang:' + x.can + ':' + i + '"><b>' + CAN[x.can] + '</b><small>' + x.than + '</small></button>'; }) + '</div>' +
      '<p class="ml-lien-chan"><button type="button" data-g="ts:' + t.truongSinh + '">' + t.truongSinh + '</button><small>' + t.napAm + '</small>' + (t.khong ? '<button type="button" data-g="khong:1">không vong</button>' : '') + '</p></div>';
  }
  function bonLien(r) { return '<div class="ml-bon ml-bon' + r.tru.length + '">' + r.tru.map(function (t, i) { return lien(r, i); }).join('') + '</div>'; }
  function dongQH(x, tru, ten2) {
    var k = KIEU[x.kieu], ds = tru ? x.o.map(function (i) { return tru[i].ten.toLowerCase(); }).join(', ') : ten2;
    return '<li>' + moc(x.kieu === 'hop' ? 1 : x.kieu === 'xung' ? -1 : 0, x.loai + (x.hanh ? ' ' + x.hanh : '')) + ' <b>' + x.chu + '</b> <small>' + ds + (x.ke === false ? ', cách trụ nên nhẹ hơn' : '') + '</small><p>' + LOAI_Y[x.loai] + (x.loai === 'Lục hợp' && x.chu.indexOf('Ngọ') >= 0 ? ' Có sách ghi cặp Ngọ Mùi là Hỏa.' : '') + (x.loai === 'Hình' && x.ghi ? ' Thuộc bộ ' + x.ghi + '.' : '') + '</p></li>';
  }

  /* ----- Lời giảng khi bấm vào một chữ ----- */
  function traBatTu(S) {
    return function (loai, k, tru) {
      var r = S.r, n = r.nhat, i = tru === undefined ? -1 : so(tru);
      if (loai === 'can' || loai === 'tang') {
        var c = so(k), y = CAN_Y[c], ta = c === n && loai === 'can' && i === 2, th = ta ? 'Nhật chủ' : B.than(n, c);
        return [CAN[c] + ', ' + amD(c) + ': ' + y[1], '<div class="ml-doi">' + canh(y[0], 120, 100) + '<div><p>' + y[2] + ' ' + y[3] + '</p><p><b>' + (ta ? 'Đây là chữ của bạn.' : 'Với ' + CAN[n] + ' thì ' + CAN[c] + ' là ' + th + '.') + '</b> ' + THAN_Y[th] + '</p>' + (loai === 'tang' ? '<p>Chữ này nằm ẩn trong chi ' + CHI[r.tru[i].chi] + ' của trụ ' + r.tru[i].ten.toLowerCase() + ', nên ít lộ ra ngoài.</p>' : i >= 0 && !ta ? '<p>Nằm ở trụ ' + r.tru[i].ten.toLowerCase() + ': sách gắn với ' + CUNG_TRU[i][1] + '.</p>' : '') + '</div></div>'];
      }
      if (loai === 'chi') {
        var h = so(k), q = []; for (var j = 0; j < 12; j++) B.haiChi(h, j).forEach(function (x) { if (x.kieu === 'hop' || x.kieu === 'xung' || x.loai === 'Lục hại') q.push(x.loai.toLowerCase() + ' với ' + CHI[j]); });
        return [CHI[h] + ', con ' + CON_CHI[h] + ', hành ' + HANH[eChi(h)], '<div class="ml-doi">' + anhChi(h, 110) + '<div><p>Giờ ' + CHI[h] + ' từ ' + gioChi(h) + ', tháng ' + CHI[h] + ' mở từ tiết ' + B.TIET[mod(h - 2, 12)] + '.</p><p>Trong bụng có ' + B.TANG[h].map(function (c) { return '<b>' + CAN[c] + '</b> (' + B.than(n, c) + ')'; }).join(', ') + '. Chữ đứng đầu là khí chính.</p><p>' + hoa(q.join(', ')) + '.</p>' + (i >= 0 ? '<p>' + CAN[n] + ' đi tới ' + CHI[h] + ' là chặng <b>' + B.truongSinh(n, h) + '</b>.</p>' : '') + '</div></div>', 'xep-nam-mau'];
      }
      if (loai === 'nhom') { var gg = NHOM[so(k)], ee = (eCan(n) + so(k)) % 5, vv = Math.round((r.sau[ee] - (so(k) ? 0 : 1)) * 10) / 10, tb = Math.max.apply(null, r.sau); return [gg.t + ': ' + gg.vai.toLowerCase(), '<p>' + gg.y + ' Trong lá số này là hành <b>' + HANH[ee] + '</b>, có ' + le(vv) + ' phần' + (so(k) ? '' : ', không kể chính bạn') + '.</p><p>' + (vv >= tb * .6 ? gg.nhieu : gg.it) + '</p>', gg.cu]; }
      if (loai === 'than') { var g = NHOM.filter(function (x, z) { return ['Tỷ Kiên Kiếp Tài', 'Thực Thần Thương Quan', 'Thiên Tài Chính Tài', 'Thất Sát Chính Quan', 'Thiên Ấn Chính Ấn'][z].indexOf(k) >= 0; })[0]; return [k, '<p>' + THAN_Y[k] + '</p>' + (g ? '<p>Thuộc nhóm <b>' + g.t + '</b>, tức “' + g.vai.toLowerCase() + '”. ' + g.y + '</p>' : '')]; }
      if (loai === 'hanh') { var e = so(k), z = mod(e - eCan(n), 5); return ['Hành ' + HANH[e], '<div class="ml-doi">' + canh(ANH_H[e], 110, 110) + '<div><p>Trong lá số có <b>' + le(r.sau[e]) + '</b> phần, kể cả tàng can. Trên mặt chữ: ' + r.mat[e] + '.</p><p>' + HANH[e] + ' sinh ' + HANH[(e + 1) % 5] + ', khắc ' + HANH[(e + 2) % 5] + ', được ' + HANH[mod(e - 1, 5)] + ' sinh, bị ' + HANH[mod(e - 2, 5)] + ' khắc.</p><p>Với bạn, hành này là nhóm <b>' + NHOM[z].t + '</b>: ' + NHOM[z].y + '</p></div></div>']; }
      if (loai === 'ts') { var v = B.TRUONG_SINH.indexOf(k); return [k, '<p>Chặng thứ ' + (v + 1) + ' trong vòng mười hai chặng, ví như ' + TS_Y[v] + '. Sách dùng vòng này để ước sức của nhật chủ khi đi qua một chi.</p><p>Tên nghe dữ như Tử, Mộ, Tuyệt chỉ nói khí đang lặng, không nói chuyện sống chết của người.</p>']; }
      if (loai === 'khong') return ['Không vong', '<p>Mười can ghép mười hai chi thì mỗi vòng mười ngày dư hai chi không có can đi cùng. Hai chi dư đó gọi là không vong.</p><p>Tuần của bạn dư <b>' + CHI[r.khongVong[0]] + '</b> và <b>' + CHI[r.khongVong[1]] + '</b>. Sách đọc là chỗ trống, việc đến chậm hoặc nhẹ đi, xấu cũng nhẹ mà tốt cũng nhẹ.</p>', 'khong-thay'];
      if (loai === 'van') { var dv = r.daiVan.ds[so(k)], ds = r.tru.concat([{ ten: 'Đại vận', can: dv.tru % 10, chi: dv.tru % 12 }]), qh = B.quanHe(ds).filter(function (x) { return x.o.indexOf(ds.length - 1) >= 0; });
        return ['Vận ' + B.ten(dv.tru) + ', ' + dv.tu + ' đến ' + (dv.tu + 9), '<p>Can ' + CAN[dv.tru % 10] + ' là <b>' + dv.than + '</b>: ' + THAN_Y[dv.than] + '</p><p>Chi ' + CHI[dv.tru % 12] + ' là chặng ' + dv.truongSinh + ' của ' + CAN[n] + '. Nạp âm ' + dv.napAm + '.</p>' + (qh.length ? '<p>Gặp lá số của bạn:</p><ul class="ml-qh">' + nhan(qh, function (x) { return dongQH(x, ds); }) + '</ul>' : '<p>Vận này không hợp cũng không xung với trụ nào.</p>') + bang(['Năm', 'Can chi', 'Thập thần'], B.luuNien(n, dv.tu, 10).map(function (v) { var a = [String(v.nam), B.ten(v.tru), v.than]; if (v.nam === H.y) a.lop = 'noi'; return a; })), 'chep-sach']; }
    };
  }

  /* ----- Tám bài giảng, nói theo chính lá số đang mở ----- */
  function baiBatTu(S) {
    var r = S.r, o = S.o, n = r.nhat, nc = CAN[n], eN = eCan(n), y = CAN_Y[n], tong = r.sau.reduce(function (a, b) { return a + b; }, 0), tro = (r.sau[eN] - 1 + r.sau[mod(eN - 1, 5)]) / (tong - 1);
    var nhom = NHOM.map(function (g, k) { var v = r.sau[(eN + k) % 5] - (k ? 0 : 1); return { k: k, v: Math.max(0, Math.round(v * 10) / 10), e: (eN + k) % 5 }; }), xep = nhom.slice().sort(function (a, b) { return b.v - a.v; }), nhieu = xep[0], it = xep[4];
    var qh = B.quanHe(r.tru), sat = B.thanSat(r.tru), kd = XN.kinhDo(XN.jd(o.d, o.m, o.y) + (o.khongGio ? 12 : o.h + o.p / 60) / 24), hMax = r.sau.indexOf(Math.max.apply(null, r.sau)), vang = HANH.filter(function (x, i) { return r.mat[i] === 0; });
    var bd = r.daiVan.batDau, tuoiBD = [[bd.nam, 'năm'], [bd.thang, 'tháng'], [bd.ngay, 'ngày']].filter(function (x) { return x[0]; }).map(function (x) { return x.join(' '); }).join(' ') || 'ít ngày', dangVan = r.daiVan.ds.map(function (v) { return H.y >= v.tu && H.y < v.tu + 10; }).indexOf(true);
    var ban = S.mau ? 'Người trong lá số mẫu' : S.ten ? sach(S.ten) : 'Bạn', chuyen = qh.filter(function (x) { return x.kieu === 'hop'; }).length, dung_ = qh.filter(function (x) { return x.kieu === 'xung'; }).length;
    var nd = { ho: 'Bên nâng nặng hơn. Sách gọi là thiên về vượng: sức có sẵn, cần chỗ để tiêu ra.', hao: 'Bên hao nặng hơn. Sách gọi là thiên về nhược: cần chỗ dựa, cần nghỉ đúng lúc.', xen: 'Hai bên gần ngang nhau. Chỗ này sách cũng cãi nhau, nên đừng vội dán chữ vượng hay nhược.' }[r.nhanDinh];
    return [
      { ten: 'Tám chữ từ đâu ra', dang: 'giup-tra-lich', loi: '<p>Lúc ' + (S.mau ? 'người trong lá số mẫu' : S.ten ? ban : 'bạn') + ' chào đời, tờ lịch ghi bốn mục: năm, tháng, ngày, giờ. Mỗi mục có một can và một chi. Bốn lần hai là tám chữ, nên gọi Bát Tự.</p><p>Tháng ở đây tính theo Mặt Trời. Kim đang chỉ tiết <b>' + r.tiet + '</b>, tức tháng ' + CHI[r.tru[1].chi] + '.</p>',
        than: vongTiet(kd, r.thangTiet) + '<ul class="ml-y"><li><b>Năm</b> đổi ở Lập Xuân, quanh ngày 4 tháng 2, không đổi ở mùng 1 Tết.</li><li><b>Tháng</b> đổi ở mười hai tiết ghi quanh vòng, không có tháng nhuận.</li><li><b>Ngày</b> đếm nối nhau theo vòng sáu mươi, chưa đứt bao giờ.</li><li><b>Giờ</b> cứ hai tiếng một chi, bắt đầu từ giờ Tý lúc 23 giờ.</li></ul>',
        sau: hang([['Năm tính theo Lập Xuân', XN.canChiNam(r.namBT)], ['Tiết đang chạy', r.tiet + ' (kinh độ Mặt Trời ' + le(kd, 1) + '°)'], ['Cách mốc đổi tiết gần nhất', r.satTiet < 48 ? le(r.satTiet, 1) + ' giờ' : le(r.satTiet / 24, 1) + ' ngày'], r.gioDung ? ['Giờ dùng để tính trụ giờ', gioPhut(r.gioDung.phut) + (r.gioDung.lech ? ' (đã chỉnh ' + (r.gioDung.lech > 0 ? '+' : '−') + Math.abs(r.gioDung.lech) + ' phút)' : '')] : null, ['Không vong', CHI[r.khongVong[0]] + ', ' + CHI[r.khongVong[1]]], ['Thai nguyên', B.ten(r.thaiNguyen) + ' (' + B.napAm(r.thaiNguyen) + ')'], r.cungMenh === null ? null : ['Cung mệnh', B.ten(r.cungMenh) + ' (' + B.napAm(r.cungMenh) + ')']]),
        nho: 'Năm theo Lập Xuân, tháng theo tiết, ngày đếm sáu mươi, giờ hai tiếng một con.', thu: { hoi: 'Bé sinh ngày 1 tháng 2 năm 2027, sau Tết Dương lịch, trước Lập Xuân. Trụ năm là năm nào?', chon: ['Bính Ngọ, năm trước', 'Đinh Mùi, năm mới'], dung: 0, giai: 'Chưa tới Lập Xuân thì trụ năm vẫn là năm cũ, kể cả khi đã sang năm dương lịch.' } },
      { ten: 'Bạn là chữ nào', dang: 'day-thu-phap', loi: '<p>Trong tám chữ, chữ trên của trụ ngày là chính mình. Sách gọi là <b>nhật chủ</b>. ' + ban + ' là chữ <b>' + nc + '</b>, ' + amD(n) + ', người xưa ví như ' + y[1] + '.</p><p>Ví von thôi nhé. ' + (n === 0 || n === 4 ? 'Tôi từng gặp một “cổ thụ” sợ độ cao.' : 'Có người “mặt trời” mà ngủ tới trưa đấy.') + '</p>',
        than: '<div class="ml-minh-the">' + canh(y[0], 220, 180) + '<div><p class="ml-to-chu nh-' + MH[eN] + '">' + nc + '</p><p>' + y[2] + '</p><p><b>Để ý:</b> ' + y[3] + '</p></div></div><p>Mười can là mười hình. Bấm từng hình để nghe:</p><div class="ml-muoi">' + nhan(CAN_Y, function (c, i) { return '<button type="button" data-g="can:' + i + '"' + (i === n ? ' class="ml-day"' : '') + '>' + canh(c[0], 72, 60) + '<b>' + CAN[i] + '</b><small>' + c[1] + '</small></button>'; }) + '</div>',
        sau: bang(['Can', 'Âm dương, hành', 'Ví như', 'So với ' + nc], CAN.map(function (c, i) { var a = ['<b>' + c + '</b>', amD(i), CAN_Y[i][1], i === n ? 'chính mình' : B.than(n, i)]; if (i === n) a.lop = 'noi'; return a; })),
        nho: 'Giáp cây to, Ất dây leo; Bính mặt trời, Đinh đèn treo; Mậu núi, Kỷ ruộng; Canh sắt, Tân vàng đeo; Nhâm sông, Quý mưa theo.', thu: { hoi: 'Muốn biết mình là chữ nào thì nhìn trụ nào?', chon: ['Trụ năm', 'Trụ ngày', 'Trụ giờ'], dung: 1, giai: 'Người mình hay hỏi tuổi theo trụ năm. Bát Tự thì lấy can của trụ ngày làm mình.' } },
      { ten: 'Năm hành đông hay thưa', dang: 'xep-nam-mau', loi: '<p>Tôi đổ tám chữ ra chiếu, gom theo năm màu. Vòng nào to là hành ấy đông. Lá số này <b>' + HANH[hMax] + '</b> đông nhất' + (vang.length ? ', còn trên mặt chữ vắng <b>' + vang.join(', ') + '</b>.' : ', và đủ cả năm hành trên mặt chữ.') + '</p><p>' + (vang.length ? 'Vắng không phải là thiếu cần bù. Ai bảo bạn mua vòng vì “khuyết ' + vang[0] + '” thì hỏi họ bán vòng gì.' : 'Đủ mặt thì vui nhà, chứ cũng không phải huy chương.') + '</p>',
        than: nguGiac(r.sau, eN) + '<p class="mo">Mũi tên đen là sinh, nuôi nhau. Nét đỏ là khắc, kìm nhau. Vòng đứt đỏ là hành của nhật chủ. Bấm vào từng vòng để xem.</p>',
        sau: bang(['Hành', 'Mặt chữ', 'Kể cả tàng can'], HANH.map(function (x, i) { return ['<span class="ml-vuong nh-' + MH[i] + '"></span>' + x, String(r.mat[i]), '<span class="ml-thanh"><i class="nh-' + MH[i] + '" style="width:' + Math.round(r.sau[i] / r.sau[hMax] * 100) + '%"></i></span> ' + le(r.sau[i])]; })) + '<p class="mo">Cột sau chia phần cho can ẩn trong chi: một can thì cả phần, hai can thì 7 và 3, ba can thì 6, 3 và 1. Mỗi phái chia một kiểu, nên chỉ xem để ước lượng.</p>',
        nho: 'Cây cháy ra lửa, lửa tàn ra đất, đất sinh vàng, vàng tan thành nước, nước nuôi cây.', thu: { hoi: 'Nước nuôi cây. Vậy Thủy với Mộc là gì của nhau?', chon: ['Thủy sinh Mộc', 'Thủy khắc Mộc', 'Mộc khắc Thủy'], dung: 0, giai: 'Đi liền một bước trên vòng là sinh, nhảy cách một hành là khắc.' } },
      { ten: 'Cả nhà quanh bạn', dang: 'ngay-tot', loi: '<p>Mười tên thập thần nghe ghê, thật ra là chuyện trong nhà. Ai sinh ra mình là Ấn, ai ngang vai là Tỷ Kiếp, mình làm ra là Thực Thương, mình quản là Tài, ai quản mình là Quan Sát.</p><p>Nhà này đông nhất là <b>' + NHOM[nhieu.k].t + '</b>, thưa nhất là <b>' + NHOM[it.k].t + '</b>.</p>',
        than: '<div class="ml-nha">' + nhan([4, 0, 3, 1, 2], function (k) { var g = NHOM[k], v = nhom[k]; return '<button type="button" data-g="nhom:' + k + '" class="ml-nha' + k + (k === nhieu.k ? ' ml-dong-nhat' : '') + '"><span class="ml-vuong nh-' + MH[v.e] + '"></span><b>' + g.t + '</b><small>' + g.vai + '</small><span class="ml-cham">' + nhan([0, 1, 2, 3, 4], function (i) { return '<i' + (v.v >= i + .75 ? ' class="day"' : v.v > i + .2 ? ' class="nua"' : '') + '></i>'; }) + '</span></button>'; }) + '<div class="ml-nha-giua nh-' + MH[eN] + '"><b>' + nc + '</b><small>mình</small></div></div><p class="mo">Mỗi chấm là một phần. Bấm vào từng vai để nghe ông kể.</p>',
        sau: bang(['Thập thần', 'Can', 'Có trong lá số'], [0, 1, 2, 3, 4].reduce(function (a, k) { return a.concat([0, 1].map(function (l) { var c = 2 * ((eN + k) % 5) + (l ? 1 - n % 2 : n % 2), t = B.than(n, c), cho = []; r.tru.forEach(function (x, i) { if (i !== 2 && x.can === c) cho.push('lộ ở trụ ' + x.ten.toLowerCase()); x.tang.forEach(function (z) { if (z.can === c) cho.push('ẩn trong ' + CHI[x.chi]); }); }); return ['<b>' + t + '</b><br><small>' + THAN_Y[t] + '</small>', CAN[c], cho.join(', ') || '<span class="mo">không có</span>']; })); }, [])),
        nho: 'Sinh ta là Ấn, ta sinh Thực Thương; ngang ta Tỷ Kiếp, ta khắc là Tài, khắc ta Quan Sát.', thu: { hoi: 'Một người quen giục bạn làm việc đúng hạn. Vai ấy gần với nhóm nào?', chon: ['Ấn', 'Quan Sát', 'Thực Thương'], dung: 1, giai: 'Đặt khuôn phép cho mình là Quan Sát. Bực thì bực, việc vẫn xong.' } },
      { ten: 'Đặt lên cân', dang: 'cham-cay', loi: '<p>Giờ tôi bỏ mọi chữ lên cân. Một bên nâng đỡ mình, một bên lấy sức của mình.</p><p>' + nd + '</p>',
        than: canDon(tro) + '<div class="ml-ba">' + nhan([['Đắc lệnh', r.lenh, 'Sinh đúng tháng được nâng', 'Tháng sinh không nâng'], ['Đắc địa', r.goc, 'Có gốc trong các chi', 'Không có gốc trong chi'], ['Đắc thế', r.the, 'Phần nâng quá nửa', 'Phần nâng chưa tới nửa']], function (x) { return '<div class="' + (x[1] ? 'co' : '') + '"><b>' + x[0] + '</b><span>' + (x[1] ? 'Có' : 'Không') + '</span><small>' + (x[1] ? x[2] : x[3]) + '</small></div>'; }) + '</div><p>Vượng không hơn nhược. Xe tải với xe đạp, mỗi thứ đi một đường. Biết mình là xe nào thì chọn đường cho hợp.</p>',
        sau: hang([['Nâng đỡ', HANH[mod(eN - 1, 5)] + ' ' + le(r.sau[mod(eN - 1, 5)]) + ' và ' + HANH[eN] + ' ' + le(Math.max(0, r.sau[eN] - 1)) + ' (không kể nhật chủ)'], ['Hao bớt', [1, 2, 3].map(function (k) { return HANH[(eN + k) % 5] + ' ' + le(r.sau[(eN + k) % 5]); }).join(', ')], ['Tháng sinh', CHI[r.tru[1].chi] + ', hành ' + HANH[eChi(r.tru[1].chi)]]]) + '<p class="mo">Đây là phép xét gọn. Người luận kỹ còn xét hợp hoá, khí của tháng, điều hậu nóng lạnh rồi mới định dụng thần. Trang này không định dụng thần thay bạn.</p>',
        nho: 'Tháng nâng là lệnh, gốc dưới là địa, bạn đông là thế.', thu: { hoi: 'Lá số thiên về nhược thì nên hiểu sao?', chon: ['Số khổ', 'Cần chỗ dựa, biết giữ sức', 'Phải đeo đá phong thủy'], dung: 1, giai: 'Nhược là lời tả thế cân, không phải lời phán về cuộc đời.' } },
      { ten: 'Chữ quen, chữ chỏi', dang: 'xem-ngay-giup-lang', loi: '<p>Các chữ trong lá số cũng như người trong làng: có cặp thân, có cặp hễ gặp là cãi. Ở đây có <b>' + (chuyen || 'không') + '</b> mối hợp và <b>' + (dung_ || 'không') + '</b> mối xung.</p><p>' + (dung_ ? 'Xung là động. Nhà có người đi xa về gần, đổi việc, chuyển chỗ, cũng là động đấy thôi.' : 'Không xung thì êm. Êm lâu quá, thỉnh thoảng tự mình bày việc mới cho vui.') + '</p>',
        than: vongChi(r.tru, qh) + (qh.length ? '<ul class="ml-qh">' + nhan(qh, function (x) { return dongQH(x, r.tru); }) + '</ul>' : '<p>Bốn trụ này không vướng cặp hợp, xung, hình, hại nào.</p>') + '<p class="mo">Dây xanh là hợp, dây đỏ là xung, dây đứt nét là hình, hại, phá.</p>',
        sau: '<h4>Thần sát trong lá số</h4>' + bang(['Sao', 'Tìm theo', 'Rơi vào'], sat.map(function (x) { var a = ['<b>' + x.ten + '</b><br><small>' + x.y + '</small>', x.theo + '<br><small>gặp ' + x.cho + '</small>', x.o.length ? 'trụ ' + x.o.map(function (i) { return r.tru[i].ten.toLowerCase(); }).join(', ') : '<span class="mo">không có</span>']; if (x.o.length) a.lop = 'noi'; return a; })) + '<p class="mo">Mỗi sách chép thần sát một khác. Bảng này lấy cách tìm thường gặp nhất.</p>',
        nho: 'Đối mặt là xung, cách bốn là hợp, đứng sát cặp đôi cũng hợp.', thu: { hoi: 'Tuổi Tý và tuổi Ngọ đứng đối nhau trên vòng. Đó là gì?', chon: ['Tam hợp', 'Lục xung', 'Lục hợp'], dung: 1, giai: 'Cách nhau sáu bậc là lục xung. Bao nhiêu nhà Tý Ngọ vẫn ăn cơm chung mấy chục năm.' } },
      { ten: 'Mười năm một chặng', dang: 'ru-chau', loi: '<p>Đời người dài, sách chia thành từng chặng mười năm, gọi là đại vận. ' + ban + ' đi <b>' + (r.daiVan.thuan ? 'thuận' : 'nghịch') + '</b>, vào chặng đầu khi được ' + tuoiBD + '.</p><p>' + (dangVan >= 0 ? 'Đang ở chặng <b>' + B.ten(r.daiVan.ds[dangVan].tru) + '</b>, ứng với ' + r.daiVan.ds[dangVan].than + '. Coi như thời tiết mười năm: mưa thì mang ô, nắng thì phơi thóc.' : 'Hiện chưa nằm trong chặng nào ở bảng dưới.') + '</p>',
        than: '<div class="ml-van" tabindex="0">' + nhan(r.daiVan.ds, function (v, i) { return '<button type="button" data-g="van:' + i + '" class="' + (i === dangVan ? 'ml-day' : '') + '"><small>' + v.tu + '</small><b class="nh-' + MH[eCan(v.tru % 10)] + '">' + CAN[v.tru % 10] + '</b><b class="nh-' + MH[eChi(v.tru % 12)] + '">' + CHI[v.tru % 12] + '</b><small>' + v.than + '</small><small>' + Math.max(0, v.tu - o.y) + ' tuổi</small></button>'; }) + '</div><p class="mo">Vuốt ngang để xem hết. Bấm một chặng để xem mười năm bên trong và chỗ nó gặp lá số.</p>',
        sau: '<h4>Mười năm quanh đây</h4>' + bang(['Năm', 'Can chi', 'Thập thần', 'Gặp lá số'], B.luuNien(n, Math.max(H.y - 2, r.namBT), 10).map(function (v) { var ds = r.tru.concat([{ ten: 'Năm ' + v.nam, can: v.tru % 10, chi: v.tru % 12 }]), q = B.quanHe(ds).filter(function (x) { return x.kieu !== 'pha' && x.o.indexOf(ds.length - 1) >= 0; }), a = ['<b>' + v.nam + '</b>', B.ten(v.tru) + '<br><small>' + v.truongSinh + '</small>', v.than, q.map(function (x) { return x.loai + ' <small>' + x.chu + '</small>'; }).join('<br>') || '<span class="mo">êm</span>']; if (v.nam === H.y) a.lop = 'noi'; return a; })) + '<p class="mo">Khởi vận khoảng ngày ' + ngan(r.daiVan.ngay) + '. Cứ ba ngày cách tiết tính một năm.</p>',
        nho: 'Nam sinh năm dương, nữ sinh năm âm thì đi thuận; còn lại đi nghịch. Ba ngày là một năm.', thu: { hoi: 'Sách nói năm nay “động”. Nên làm gì?', chon: ['Ở yên trong nhà', 'Chuẩn bị kỹ hơn rồi vẫn đi', 'Cúng giải hạn cho đắt tiền'], dung: 1, giai: 'Biết trời có thể mưa thì mang ô. Việc cần đi vẫn đi.' } },
      { ten: 'Đem ra dùng', dang: 'dong-vien', loi: '<p>Học tới đây thì gập sách lại, hỏi: vậy mai mình làm gì khác đi? Tôi gợi ba việc nhỏ, chọn một việc thôi.</p><p>Thấy hợp thì giữ. Không hợp thì bỏ, tôi không giận.</p>',
        than: '<ol class="ml-viec"><li><b>Theo chữ ' + nc + ' của mình</b>' + y[4] + '</li><li><b>Vì ' + NHOM[nhieu.k].t + ' đông</b>' + NHOM[nhieu.k].nhieu + '</li><li><b>Vì ' + NHOM[it.k].t + ' thưa</b>' + NHOM[it.k].it + '</li></ol><div class="ml-tu-hoi"><h4>Ba câu để tự soi</h4><ul class="ml-y"><li>Điều nào ở trên giống mình thật, điều nào chỉ nghe thuận tai?</li><li>Gần đây lần nào mình làm khác hẳn lời tả? Lúc ấy điều gì đã giúp?</li><li>Nếu không có lá số, mình có quyết như vậy không?</li></ul></div><p>Chuyện sức khoẻ thì hỏi thầy thuốc, tiền bạc thì xem sổ sách, cưới hỏi thì hỏi người trong cuộc. Lá số ngồi ghế khách, đừng mời lên ghế chủ.</p>',
        nho: 'Lá số là gương soi, không phải bản án.' }
    ];
  }

  /* ----- Khung công cụ ----- */
  U.dung['bat-tu'] = function (g) {
    var SO = soLuu('bat-tu'), S = { mau: true, ten: '', o: { d: 15, m: 8, y: 1992, h: 9, p: 20, khongGio: false, nu: true, mui: 7, heGio: 'dan', kinhDo: 105.85, ranh: 'nuaDem', chieu: '' } }, moNgan, bao = [], goc = theoLink(function (h) { return XN.lk.docBatTu(h, TINH_THANH.map(function (x) { return x[0]; })); });
    S.r = B.laSo(S.o);
    ngheGiang(g, function (a, b, c) { return traBatTu(S)(a, b, c); });
    function doi(o, ten, mau) { S.o = o; S.r = B.laSo(o); S.ghi = o.ghi || ''; S.ten = ten || ''; S.mau = !!mau; bao.forEach(function (f) { f(); }); }

    /* 1. Lá số của tôi */
    function laSo(o) {
      var cu_ = SO.doc();
      o.innerHTML = '<div class="ml-chao">' + noi(cu_.length ? 'day-tre' : 'dong-vien', cu_.length ? '<p>Lại gặp bạn rồi. Sổ cũ tôi vẫn để đây, bấm tên là mở lại.</p>' : '<p>Chào bạn, mời ngồi. Cho tôi xin ngày giờ sinh, rồi tôi chỉ từng chữ một.</p><p>Chưa muốn khai cũng được. Tôi bày sẵn một lá số mẫu để bạn xem.</p>') + '</div><div class="ml-so-luu" hidden></div>' +
        '<details class="ml-khai" open><summary>Ngày giờ sinh</summary><form class="mau">' + U.oNgay('n', 'Ngày sinh, dương lịch', { d: '', m: '', y: XN.cc.NAM_SINH }) +
        '<label>Giờ sinh (0 đến 23)<input name="h" type="number" inputmode="numeric" min="0" max="23"></label><label>Phút<input name="p" type="number" inputmode="numeric" min="0" max="59"></label><label>Giới tính<select name="g">' + chon([['', 'Nam'], ['1', 'Nữ']], '') + '</select></label>' +
        '<label class="tich rong"><input type="checkbox" name="kg"> Không nhớ giờ sinh, xem ba trụ thôi</label>' +
        '<details class="rong ml-kyhon"><summary>Tuỳ chọn cho người muốn tính kỹ</summary><div class="mau"><label class="rong">Giờ dùng cho trụ ngày và trụ giờ<select name="he">' + chon([['dan', 'Giờ đồng hồ (cách thường dùng)'], ['tb', 'Giờ Mặt Trời trung bình tại nơi sinh'], ['that', 'Giờ Mặt Trời thật tại nơi sinh']], 'dan') + '</select></label><label class="rong">Nơi sinh (khi chọn giờ Mặt Trời)<select name="noi">' + chon(TINH_THANH, '105.85') + '</select></label><label class="rong">Múi giờ của đồng hồ lúc sinh (GMT+)<input name="mui" type="number" min="-12" max="14" step="1" value="7"></label><label class="rong">Sinh từ 23:00 đến 23:59 thì tính<select name="ranh">' + chon([['nuaDem', 'Vẫn là ngày cũ (đổi ngày lúc 0 giờ)'], ['gioTy', 'Sang ngày mới (đổi ngày lúc 23 giờ)'], ['tachTy', 'Ngày cũ, can giờ theo ngày mới']], 'nuaDem') + '</select></label><label class="rong">Chiều đại vận<select name="chieu">' + chon([['', 'Theo giới tính và can năm'], ['thuan', 'Thuận'], ['nghich', 'Nghịch']], '') + '</select></label></div></details>' +
        '<div class="hang rong">' + nut + ' chinh" data-lap>Lập lá số</button></div><p class="loi-nhap rong" role="alert" hidden></p></form></details><div class="ml-kq"></div><div class="ml-bai-o"></div><div class="ml-duoi"></div>';
      var f = $('form', o), loi = $('.loi-nhap', f), kq = $('.ml-kq', o), khai = $('.ml-khai', o); $('[data-lap]', f).type = 'submit';
      f.kg.onchange = function () { f.h.disabled = f.p.disabled = f.kg.checked; };
      f.onsubmit = function (e) {
        e.preventDefault(); var n = U.lay(f, 'n'), kg = f.kg.checked, h = so(f.h.value), p = so(f.p.value || '0'); loi.hidden = true;
        function sai(t) { loi.textContent = t; loi.hidden = false; }
        if (!n) return sai('Ngày này không có thật, hoặc nằm ngoài khoảng 1900 đến 2100. Bạn xem lại ba ô ở trên.');
        if (!kg && (f.h.value === '' || h < 0 || h > 23 || p < 0 || p > 59)) return sai('Giờ từ 0 đến 23, phút từ 0 đến 59. Không nhớ giờ thì tích vào ô “Không nhớ giờ sinh”.');
        doi({ d: n.d, m: n.m, y: n.y, h: kg ? 12 : h, p: kg ? 0 : p, khongGio: kg, nu: !!f.g.value, mui: f.mui.value === '' ? 7 : so(f.mui.value), heGio: f.he.value, kinhDo: parseFloat(f.noi.value), ranh: f.ranh.value, chieu: f.chieu.value, ghi: !S.mau && n.d === S.o.d && n.m === S.o.m && n.y === S.o.y && !!f.g.value === !!S.o.nu ? S.ghi : '' });
        boLink(); khai.open = false; kq.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
      };
      function dien() { var x = S.o; U.dat(f, 'n', x); f.h.value = x.khongGio ? '' : x.h; f.p.value = x.khongGio ? '' : x.p; f.g.value = x.nu ? '1' : ''; f.kg.checked = x.khongGio; f.h.disabled = f.p.disabled = x.khongGio; f.he.value = x.heGio; f.noi.value = x.kinhDo.toFixed(2); f.mui.value = x.mui; f.ranh.value = x.ranh; f.chieu.value = x.chieu; }
      function moSo() { SO.ve($('.ml-so-luu', o), function (x) { boLink(); doi(x.du, x.ten); dien(); khai.open = false; }, 'Sổ của bạn'); }
      function ve() {
        var r = S.r, x = S.o, ghi = [];
        if (r.satTiet < .5) ghi.push('Giờ sinh sát mốc đổi tiết, cách chưa đầy 30 phút. Lệch vài phút là đổi trụ tháng, có khi cả trụ năm. Bạn hỏi lại giờ cho chắc.');
        if (x.khongGio) ghi.push('Chưa có giờ nên chỉ có ba trụ, và trụ ngày tính như sinh ban ngày. Ba trụ vẫn học được bảy phần.');
        if (r.gioDung && r.gioDung.lech) ghi.push('Giờ đã chỉnh theo Mặt Trời: ' + gioPhut(r.gioDung.phut) + ' ngày ' + ngan(r.gioDung.ngay) + ', lệch ' + (r.gioDung.lech > 0 ? '+' : '−') + Math.abs(r.gioDung.lech) + ' phút so với đồng hồ.');
        kq.innerHTML = '<div class="ml-dau-kq"><p class="ml-ten-kq">' + (S.mau ? '<span class="ml-chip ml-mau">Lá số mẫu</span> ' : '') + '<b>' + (S.ten ? sach(S.ten) : S.mau ? 'Một người sinh ' + ngan(x) : 'Sinh ' + ngan(x)) + '</b> <small>' + (S.ten ? ngan(x) + ', ' : '') + (x.khongGio ? 'chưa rõ giờ' : hai(x.h) + ':' + hai(x.p)) + ', ' + (x.nu ? 'nữ' : 'nam') + '</small></p></div>' + bonLien(r) + '<p class="mo">Bấm vào chữ nào, ông Đồ giảng chữ ấy.</p>' + (ghi.length ? '<div class="ghi-chu">' + ghi.map(function (t) { return '<p>' + t + '</p>'; }).join('') + '</div>' : '') +
          (r.khuya ? '<details class="ml-sau" open><summary>Sinh sau 23 giờ: ba cách tính</summary>' + bang(['Đổi ngày', 'Trụ ngày', 'Trụ giờ'], [['nuaDem', 'Lúc 0 giờ'], ['gioTy', 'Lúc 23 giờ'], ['tachTy', 'Ngày cũ, giờ theo ngày mới']].map(function (k) { var z = B.laSo(Object.assign({}, x, { ranh: k[0] })), a = [k[1], B.ten(z.tru[2].tru), B.ten(z.tru[3].tru)]; if (k[0] === x.ranh) a.lop = 'noi'; return a; })) + '<p class="mo">Sách chưa thống nhất. Đổi cách tính ở phần tuỳ chọn, đọc cả hai rồi xem bên nào giống mình.</p></details>' : '');
        baiGiang($('.ml-bai-o', o), baiBatTu(S), 'bat-tu');
        hangNut($('.ml-duoi', o), { so: SO, goiY: S.ten ? S.ten : 'Lá số ' + ngan(S.o).replace(/\//g, '-'), du: function () { return Object.assign({}, S.o, { ghi: S.ghi }); }, ghi: function (x) { S.ghi = x; }, sau: moSo, tep: function () { return 'la-so-bat-tu.png'; }, link: { loi: 'Link mở lại đúng lá số này. Link có ghi ngày giờ sinh' + (x.heGio === 'dan' ? ' và giới tính' : ', giới tính và nơi sinh') + '. Tên thì không ghi.', duoi: function () { return XN.lk.vietBatTu(S.o); } }, chu: chuLaSo, anh: anhLaSo, giay: giayLaSo, phep: function () { return 'năm đổi ở Lập Xuân, tháng đổi theo tiết khí; trụ giờ theo ' + ({ dan: 'giờ đồng hồ', tb: 'giờ Mặt Trời trung bình', that: 'giờ Mặt Trời thật' })[S.o.heGio] + '; ngày mới bắt đầu ' + ({ nuaDem: 'lúc 0 giờ', gioTy: 'lúc 23 giờ', tachTy: 'lúc 0 giờ, giờ Tý khuya theo ngày mới' })[S.o.ranh] + '.'; } });
      }
      bao.push(ve); moSo(); if (goc) { doi(goc); dien(); khai.open = false; } else if (cu_.length) { doi(cu_[0].du, cu_[0].ten); dien(); khai.open = false; } else ve();
    }
    function chuLaSo() { var r = S.r, x = S.o; return 'Lá số Bát Tự' + (S.ten ? ' của ' + S.ten : '') + ', sinh ' + ngan(x) + (x.khongGio ? '' : ' ' + hai(x.h) + ':' + hai(x.p)) + ' (' + (x.nu ? 'nữ' : 'nam') + ')\n' + r.tru.map(function (t) { return t.ten + ': ' + B.ten(t.tru) + ' (' + t.than + ', ' + t.napAm + ')'; }).join('\n') + '\nNhật chủ: ' + CAN[r.nhat] + ', ' + amD(r.nhat) + '\nNgũ hành kể cả tàng can: ' + HANH.map(function (h, i) { return h + ' ' + le(r.sau[i]); }).join(', ') + '\nĐại vận: ' + r.daiVan.ds.map(function (v) { return v.tu + ' ' + B.ten(v.tru); }).join(', ') + '\nLập tại www.lichxua.com'; }
    function giayLaSo() { var r = S.r; return '<h2>Lá số Bát Tự' + (S.ten ? ' của ' + sach(S.ten) : '') + '</h2><p>Sinh ' + ngan(S.o) + (S.o.khongGio ? '' : ' lúc ' + hai(S.o.h) + ':' + hai(S.o.p)) + ', ' + (S.o.nu ? 'nữ' : 'nam') + '. Nhật chủ ' + CAN[r.nhat] + ', ' + amD(r.nhat) + '.</p>' + bonLien(r) + baiBatTu(S).slice(1).map(function (b) { return '<section class="ml-bai-gon"><h3>' + b.ten + '</h3>' + (b.nho ? cauNho(b.nho) : '') + b.than + '</section>'; }).join('') + '<p>Lập tại www.lichxua.com. Tri thức truyền thống, để tham khảo.</p>'; }
    function anhLaSo() {
      var r = S.r, x = S.o, v = giayVe(1080, 1440), c = v.x;
      return Promise.all([choChu(), anhCu('day-tre')].concat(r.tru.map(function (t) { return anhTep('tranh/' + TEP_CHI[t.chi] + '.svg'); }))).then(function (k) {
        v.chu('Lá số Bát Tự', 90, 140, 66, '#b3261a'); v.chu((S.ten ? S.ten + ', ' : 'Sinh ') + ngan(x) + (x.khongGio ? '' : ', ' + hai(x.h) + ':' + hai(x.p)), 92, 196, 32, '#403d37', 'left', 560, 600, '"Be Vietnam Pro"');
        if (k[1]) c.drawImage(k[1], 690, 62, 310, 310 / k[1].tl);
        var n = r.tru.length, w = (900 - (n - 1) * 18) / n;
        r.tru.forEach(function (t, i) {
          var X = 90 + i * (w + 18), eC = eCan(t.can), eH = eChi(t.chi), a = k[2 + i];
          v.khung(X, 290, w, 640, i === 2 ? 9 : 5, i === 2 ? '#b3261a' : '#1b1a18', '#fdfdf9'); v.chu(t.ten, X + w / 2, 345, 38, '#1b1a18', 'center'); v.chu(t.than, X + w / 2, 384, 24, '#7a4a2a', 'center', w - 20, 700, '"Be Vietnam Pro"');
          c.fillStyle = MAU_H[eC]; c.fillRect(X + 12, 404, w - 24, 150); v.chu(CAN[t.can], X + w / 2, 500, 74, CHU_H[eC], 'center', w - 34); v.chu(amD(t.can), X + w / 2, 538, 22, CHU_H[eC], 'center', w - 30, 600, '"Be Vietnam Pro"');
          c.fillStyle = MAU_H[eH]; c.fillRect(X + 12, 566, w - 24, 270); if (a) { var ww = Math.min(w - 44, 150 * a.tl); c.drawImage(a, X + (w - ww) / 2, 580, ww, ww / a.tl); } v.chu(CHI[t.chi], X + w / 2, 800, 70, CHU_H[eH], 'center', w - 34);
          v.chu(t.napAm, X + w / 2, 878, 24, '#403d37', 'center', w - 20, 600, '"Be Vietnam Pro"'); v.chu(t.truongSinh, X + w / 2, 912, 24, '#403d37', 'center', w - 20, 600, '"Be Vietnam Pro"');
        });
        var max = Math.max.apply(null, r.sau); HANH.forEach(function (h, i) { var Y = 985 + i * 46; v.chu(h, 92, Y + 28, 30, '#1b1a18'); c.fillStyle = MAU_H[i]; c.fillRect(190, Y, 8 + 380 * r.sau[i] / max, 34); c.strokeStyle = '#1b1a18'; c.lineWidth = 3; c.strokeRect(190, Y, 8 + 380 * r.sau[i] / max, 34); v.chu(le(r.sau[i]), 214 + 380 * r.sau[i] / max, Y + 27, 26, '#1b1a18', 'left', 0, 600, '"Be Vietnam Pro"'); });
        v.chu('Chữ của mình: ' + CAN[r.nhat], 670, 1012, 34, '#b3261a', 'left', 320); v.doan(CAN_Y[r.nhat][2] + ' ' + CAN_Y[r.nhat][3], 670, 1056, 24, 320, 36);
        v.chu('Lá số là gương soi, không phải bản án.', 92, 1290, 34, '#1b1a18', 'left', 896); v.chu('www.lichxua.com', 92, 1345, 30, '#b3261a'); return v.c;
      });
    }

    /* 2. Hôm nay: ngày nào đi qua lá số thì gặp gì */
    function homNay(o) {
      var ng = { d: H.d, m: H.m, y: H.y };
      function cong(n, k) { return XN.tuJd(XN.jd(n.d, n.m, n.y) + k); }
      function ve() {
        var r = S.r, t = B.truNgay(ng), c = t[2].can, h = t[2].chi, k = thanNhom(r.nhat, c), N = NHOM[k], ds = r.tru.concat([{ ten: 'Ngày xem', can: c, chi: h }]), L = ds.length - 1, q = B.quanHe(ds).filter(function (x) { return x.o.indexOf(L) >= 0; }), xung = q.filter(function (x) { return x.kieu === 'xung'; }), hop = q.filter(function (x) { return x.kieu === 'hop'; }), la = ng.d === H.d && ng.m === H.m && ng.y === H.y;
        var J = XN.jd(ng.d, ng.m, ng.y), tuan = [-3, -2, -1, 0, 1, 2, 3].map(function (z) { var n = cong(ng, z), v = B.truNgay(n)[2], qq = B.quanHe(r.tru.concat([{ ten: '', can: v.can, chi: v.chi }])).filter(function (x) { return x.o.indexOf(L) >= 0; }); return { n: n, z: z, can: v.can, chi: v.chi, hop: qq.some(function (x) { return x.kieu === 'hop'; }), xung: qq.some(function (x) { return x.kieu === 'xung'; }) }; });
        o.innerHTML = noi(N.cu, '<p>' + (la ? 'Hôm nay' : 'Ngày ' + ngan(ng)) + ' là <b>' + CAN[c] + ' ' + CHI[h] + '</b>. Chữ ' + CAN[c] + ' với chữ ' + CAN[r.nhat] + (S.mau ? ' trong lá số mẫu' : ' của bạn') + ' là <b>' + B.than(r.nhat, c) + '</b>. ' + N.ngay + '</p>' + (xung.length ? '<p>Có chữ xung với trụ ' + xung[0].o.filter(function (i) { return i < L; }).map(function (i) { return ds[i].ten.toLowerCase(); }).join(', ') + '. Việc gấp vẫn làm, chừa thêm chút thời gian cho khỏi vội.</p>' : hop.length ? '<p>Lại có chữ hợp với trụ ' + hop[0].o.filter(function (i) { return i < L; }).map(function (i) { return ds[i].ten.toLowerCase(); }).join(', ') + ', dễ nói chuyện với người ta hơn.</p>' : '')) +
          (S.mau ? '<p class="ghi-chu">Đang so với lá số mẫu. ' + nut + ' gon" data-ve1>Nhập ngày sinh của bạn</button></p>' : '') +
          '<div class="ml-tuan">' + nhan(tuan, function (x) { var hn = XN.jd(x.n.d, x.n.m, x.n.y) === XN.jd(H.d, H.m, H.y); return '<button type="button" data-z="' + x.z + '"' + (x.z ? '' : ' aria-current="date"') + '><small>' + (hn ? 'Hôm nay' : hai(x.n.d) + '/' + hai(x.n.m)) + '</small>' + anhChi(x.chi, 44) + '<b>' + CAN[x.can] + '<br>' + CHI[x.chi] + '</b><i class="' + (x.xung ? 'xung' : x.hop ? 'hop' : '') + '">' + (x.xung ? 'xung' : x.hop ? 'hợp' : 'êm') + '</i></button>'; }) + '</div>' +
          (q.length ? '<h3>Ngày này gặp lá số</h3><ul class="ml-qh">' + nhan(q, function (x) { return dongQH(x, ds); }) + '</ul>' : '<p>Ngày này không hợp cũng không xung với trụ nào. Một ngày bình thường, và bình thường là tốt rồi.</p>') +
          '<h3>Ba lớp thời gian</h3>' + bang(['Lớp', 'Can chi', 'Thập thần', 'Chặng'], t.map(function (x, i) { return [['Năm', 'Tháng', 'Ngày'][i], '<b>' + B.ten(x.tru) + '</b>', B.than(r.nhat, x.can), B.truongSinh(r.nhat, x.chi)]; })) + '<form class="mau">' + U.oNgay('x', 'Xem ngày khác', ng) + '<div class="hang rong">' + nut + ' chinh" data-xem>Xem ngày này</button>' + (la ? '' : nut + '" data-hn>Về hôm nay</button>') + '</div></form><p class="mo">Xem ngày kiểu này để tự nhắc mình, không phải để hoãn việc cần làm.</p>';
        $$('[data-z]', o).forEach(function (b) { b.onclick = function () { ng = cong(ng, so(b.dataset.z)); ve(); }; }); var f = $('form', o); $('[data-xem]', f).type = 'submit'; f.onsubmit = function (e) { e.preventDefault(); var n = U.lay(f, 'x'); if (n) { ng = n; ve(); } }; if ($('[data-hn]', o)) $('[data-hn]', o).onclick = function () { ng = { d: H.d, m: H.m, y: H.y }; ve(); }; if ($('[data-ve1]', o)) $('[data-ve1]', o).onclick = function () { moNgan('la-so'); };
      }
      bao.push(ve); ve();
    }

    /* 3. So hai người */
    function haiNguoi(o) {
      var ds = SO.doc();
      o.innerHTML = noi('giup-tra-lich', '<p>Hai lá số đặt cạnh nhau thì thấy chỗ nào dễ hiểu ý nhau, chỗ nào hay vấp. Tôi không chấm điểm. Người ta sống với nhau bằng cách cư xử, chứ ai sống bằng điểm.</p>') + '<form class="mau ml-hai">' + [['a', 'Người thứ nhất', S.mau ? { d: 15, m: 8, y: XN.cc.NAM_SINH } : S.o], ['b', 'Người thứ hai', ds[1] ? ds[1].du : { d: 20, m: 11, y: XN.cc.NAM_SINH }]].map(function (x) { return U.oNgay(x[0], x[1] + ', ngày sinh dương lịch', x[2]); }).join('') + '<p class="mo rong">So ba trụ năm, tháng, ngày. Trụ giờ chỉ thêm chi tiết nên để ngoài cho gọn.</p><div class="hang rong">' + nut + ' chinh" data-so>Đặt cạnh nhau</button></div></form><div class="ml-kq2"></div>';
      var f = $('form', o), kq = $('.ml-kq2', o); $('[data-so]', f).type = 'submit';
      function ve() {
        var a = U.lay(f, 'a'), b = U.lay(f, 'b'); if (!a || !b) { kq.innerHTML = U.SAI; return; }
        var A = B.laSo(Object.assign({ khongGio: true }, a)), Z = B.laSo(Object.assign({ khongGio: true }, b)), na = A.nhat, nb = Z.nhat, k1 = thanNhom(na, nb), k2 = thanNhom(nb, na), T = ['Năm', 'Tháng', 'Ngày'];
        var LOI = ['Hai người cùng hành nên dễ hiểu nhau, mà cũng dễ ganh nhau. Việc chung nên chia phần trước.', 'Người thứ nhất hay khơi chuyện, người thứ hai được đà mà lớn lên. Nhớ hỏi lại người khơi có mệt không.', 'Người thứ nhất thích sắp xếp cho người thứ hai. Sắp vừa thôi, chừa cho nhau khoảng riêng.', 'Người thứ hai hay nhắc nhở người thứ nhất. Nhắc bằng giọng nhẹ thì thành chỗ dựa.', 'Người thứ hai hay đỡ cho người thứ nhất. Được đỡ thì nói một tiếng cảm ơn, đừng coi là lẽ thường.'];
        var cap = []; [0, 1, 2].forEach(function (i) { [0, 1, 2].forEach(function (j) { B.haiCan(A.tru[i].can, Z.tru[j].can).forEach(function (x) { cap.push([x, CAN[A.tru[i].can] + ' ' + CAN[Z.tru[j].can], T[i], T[j], i === 2 && j === 2]); }); B.haiChi(A.tru[i].chi, Z.tru[j].chi).forEach(function (x) { if (x.kieu !== 'pha') cap.push([x, CHI[A.tru[i].chi] + ' ' + CHI[Z.tru[j].chi], T[i], T[j], i === 2 && j === 2]); }); }); });
        var bu = HANH.map(function (h, i) { return [i, A.sau[i], Z.sau[i]]; }), mx = Math.max.apply(null, A.sau.concat(Z.sau)), do_ = bu.filter(function (x) { return (x[1] < .5) !== (x[2] < .5); });
        kq.innerHTML = '<div class="ml-hai-nguoi"><div>' + canh(CAN_Y[na][0], 160, 130) + '<b class="nh-' + MH[eCan(na)] + '">' + CAN[na] + '</b><small>' + CAN_Y[na][1] + '</small></div><p>' + (na === nb ? 'cùng một chữ' : (['cùng hành', HANH[eCan(na)] + ' sinh ' + HANH[eCan(nb)], HANH[eCan(na)] + ' khắc ' + HANH[eCan(nb)], HANH[eCan(nb)] + ' khắc ' + HANH[eCan(na)], HANH[eCan(nb)] + ' sinh ' + HANH[eCan(na)]][k1])) + '</p><div>' + canh(CAN_Y[nb][0], 160, 130) + '<b class="nh-' + MH[eCan(nb)] + '">' + CAN[nb] + '</b><small>' + CAN_Y[nb][1] + '</small></div></div>' + noi('ngay-tot', '<p>' + LOI[k1] + '</p><p>Người thứ hai trong mắt người thứ nhất là <b>' + B.than(na, nb) + '</b>, nhóm ' + NHOM[k1].t + '. Nhìn ngược lại là <b>' + B.than(nb, na) + '</b>, nhóm ' + NHOM[k2].t + '.</p>') +
          '<h3>Các chữ gặp nhau</h3>' + (cap.length ? '<ul class="ml-qh">' + nhan(cap, function (x) { return '<li>' + moc(x[0].kieu === 'hop' ? 1 : x[0].kieu === 'xung' ? -1 : 0, x[0].loai) + ' <b>' + x[1] + '</b> <small>trụ ' + x[2].toLowerCase() + ' với trụ ' + x[3].toLowerCase() + (x[4] ? ', hai trụ ngày nên đáng để ý nhất' : '') + '</small></li>'; }) + '</ul>' : '<p>Không có cặp hợp hay xung nào. Chưa có gì để vui sớm, cũng chẳng có gì để lo.</p>') +
          '<h3>Năm hành đặt cạnh nhau</h3><div class="ml-hai-thanh">' + nhan(bu, function (x) { return '<div><span class="ml-trai"><i class="nh-' + MH[x[0]] + '" style="width:' + Math.round(x[1] / mx * 100) + '%"></i></span><b>' + HANH[x[0]] + '</b><span><i class="nh-' + MH[x[0]] + '" style="width:' + Math.round(x[2] / mx * 100) + '%"></i></span></div>'; }) + '</div>' + (do_.length ? '<p>Hành ' + do_.map(function (x) { return '<b>' + HANH[x[0]] + '</b> bên ' + (x[1] < .5 ? 'thứ nhất' : 'thứ hai') + ' thưa mà bên kia có'; }).join('; ') + '. Sách gọi là bù cho nhau.</p>' : '<p>Hai bên không có chỗ nào bên vắng hẳn bên đầy.</p>') + '<p class="ghi-chu">Xung nhiều không có nghĩa là không hợp nhau, hợp nhiều cũng không giữ được người. Chuyện cưới hỏi, hùn hạp thì hỏi nhau cho thật.</p>';
      }
      f.onsubmit = function (e) { e.preventDefault(); ve(); }; ve();
    }

    /* 4. Sổ tra */
    function soTraBT(o) {
      var chiBang = CHI.map(function (c, h) { var hop = [], xung = '', hai_ = ''; for (var j = 0; j < 12; j++) B.haiChi(h, j).forEach(function (x) { if (x.loai === 'Lục hợp') hop.push(CHI[j]); if (x.loai === 'Lục xung') xung = CHI[j]; if (x.loai === 'Lục hại') hai_ = CHI[j]; }); var th = B.TAM_HOP.filter(function (t) { return t.c.indexOf(h) >= 0; })[0]; return ['<b>' + c + '</b><br><small>' + CON_CHI[h] + ', ' + HANH[eChi(h)] + '</small>', gioChi(h), B.TANG[h].map(function (x) { return CAN[x]; }).join(', '), hop[0], th.c.map(function (x) { return CHI[x]; }).join(' ') + ' <small>' + th.h + '</small>', xung, hai_]; });
      var chuY = 'data-tim';
      soTra(o, [
        ['Mười can', bang(['Can', 'Hành', 'Ví như', 'Hợp với', 'Tính'], CAN.map(function (c, i) { return ['<b>' + c + '</b>', amD(i), CAN_Y[i][1], CAN[(i + 5) % 10] + ' <small>hoá ' + B.haiCan(i, (i + 5) % 10)[0].hanh + '</small>', CAN_Y[i][2]]; }))],
        ['Mười hai chi', bang(['Chi', 'Giờ', 'Tàng can', 'Lục hợp', 'Tam hợp', 'Xung', 'Hại'], chiBang)],
        ['Mười thập thần', bang(['Thập thần', 'Nghĩa'], Object.keys(THAN_Y).slice(0, 10).map(function (k) { return ['<b>' + k + '</b>', THAN_Y[k]]; })) + '<h4>Tra nhanh: hàng là nhật chủ, cột là can gặp</h4>' + bang([''].concat(CAN), CAN.map(function (c, i) { return ['<b>' + c + '</b>'].concat(CAN.map(function (x, j) { return '<small>' + (i === j ? 'Tỷ Kiên' : B.than(i, j)) + '</small>'; })); }))],
        ['Vòng Trường Sinh', bang(['Can'].concat(B.TRUONG_SINH), CAN.map(function (c, i) { return ['<b>' + c + '</b>'].concat(B.TRUONG_SINH.map(function (t) { for (var h = 0; h < 12; h++) if (B.truongSinh(i, h) === t) return CHI[h]; return ''; })); })) + bang(['Chặng', 'Ví như'], B.TRUONG_SINH.map(function (t, i) { return ['<b>' + t + '</b>', TS_Y[i]]; })) + '<p class="mo">Can dương đi thuận, can âm đi nghịch.</p>'],
        ['Hợp, xung, hình, hại', '<ul class="ml-y">' + Object.keys(LOAI_Y).map(function (k) { return '<li ' + chuY + '="' + k + '"><b>' + k + '.</b> ' + LOAI_Y[k] + '</li>'; }).join('') + '</ul>' + bang(['Bộ', 'Ba chi', 'Thành hành'], B.TAM_HOP.map(function (t) { return ['Tam hợp', t.c.map(function (x) { return CHI[x]; }).join(' '), t.h]; }).concat(B.TAM_HOI.map(function (t) { return ['Tam hội mùa ' + t.p, t.c.map(function (x) { return CHI[x]; }).join(' '), t.h]; })))],
        ['Mười hai tháng tiết khí', bang(['Tháng', 'Mở từ tiết', 'Khoảng', 'Năm nay'], B.TIET.map(function (t, i) { var j = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 1][i], n = null; for (var x = 1; x <= 12; x++) { var z = { d: x, m: j, y: H.y }, k = mod(XN.kinhDo(XN.jd(x, j, H.y) + 1) - 315 - i * 30 + 180, 360) - 180; if (k >= 0) { n = z; break; } } return ['<b>' + CHI[mod(i + 2, 12)] + '</b>', t, 'đầu tháng ' + j, n ? ngan(n) : '']; }))],
        ['Sáu mươi hoa giáp và nạp âm', '<div class="ml-giap">' + nhan(Array.apply(null, Array(60)), function (x, i) { return '<div data-tim="' + B.ten(i) + '"><b>' + B.ten(i) + '</b><small>' + B.napAm(i) + '</small><small>' + (1924 + i) + ', ' + (1984 + i) + '</small></div>'; }) + '</div>'],
        ['Tìm ngày theo can chi', '<p>Bạn có ba trụ (hoặc bốn) mà không nhớ ngày dương lịch? Chọn chữ, tôi dò lịch từ 1900 đến 2100.</p><form class="mau ml-nguoc">' + ['Năm', 'Tháng', 'Ngày', 'Giờ'].map(function (t, i) { return '<label>Trụ ' + t.toLowerCase() + '<select name="t' + i + '">' + (i === 3 ? '<option value="">không rõ</option>' : '') + nhan(Array.apply(null, Array(60)), function (x, k) { return '<option value="' + k + '"' + (i < 3 && k === S.r.tru[i].tru ? ' selected' : '') + '>' + B.ten(k) + '</option>'; }) + '</select></label>'; }).join('') + '<div class="hang rong">' + nut + ' chinh" data-do>Dò lịch</button></div></form><div role="status"></div>', function (s) { var f = $('form', s), k = $('div[role=status]', s); $('[data-do]', f).type = 'submit'; f.onsubmit = function (e) { e.preventDefault(); var a = [0, 1, 2, 3].map(function (i) { return f['t' + i].value; }), r = B.traNguoc(+a[0], +a[1], +a[2], a[3] === '' ? null : +a[3], 1900, 2100); k.innerHTML = r.length ? '<p>Có ' + r.length + ' ngày khớp:</p><p>' + r.map(function (x) { return '<b>' + ngan(x) + '</b>' + (a[3] === '' ? '' : ' khoảng ' + x.h + ' giờ'); }).join(', ') + '</p>' : '<p>Không có ngày nào khớp. Can tháng phụ thuộc can năm, can giờ phụ thuộc can ngày, nên không phải bộ chữ nào cũng có thật.</p>'; }; }]
      ], '<p>Đây là sổ tay của tôi. Quên chữ nào, gõ chữ ấy.</p>');
    }

    /* 5. Ông đố */
    function doBT(o) {
      function sinh() {
        var k = Math.floor(Math.random() * 8), a = Math.floor(Math.random() * 10), h = Math.floor(Math.random() * 12), b = Math.floor(Math.random() * 10), e = Math.floor(Math.random() * 5);
        if (k === 0) return cau('Chữ ' + CAN[a] + ' được ví với gì?', CAN_Y[a][1], CAN_Y.map(function (x) { return x[1]; }), CAN[a] + ' là ' + amD(a) + '. ' + CAN_Y[a][2]);
        if (k === 1) return cau('Hành nào sinh ra ' + HANH[e] + '?', HANH[(e + 4) % 5], HANH.filter(function (x, i) { return i !== e; }), HANH[(e + 4) % 5] + ' sinh ' + HANH[e] + '. Trên vòng, hành sinh đứng ngay trước.');
        if (k === 2) return cau(HANH[e] + ' khắc hành nào?', HANH[(e + 2) % 5], HANH.filter(function (x, i) { return i !== e; }), 'Khắc là nhảy cách một: ' + HANH[e] + ' khắc ' + HANH[(e + 2) % 5] + '.');
        if (k === 3) return cau('Chi ' + CHI[h] + ' xung với chi nào?', CHI[(h + 6) % 12], CHI.filter(function (x, i) { return i !== h; }), 'Cộng sáu bậc là gặp: ' + CHI[h] + ' đối ' + CHI[(h + 6) % 12] + '.');
        if (k === 4) { var t = lay1(B.TAM_HOP), t3 = CHI[t.c[2]]; return cau(CHI[t.c[0]] + ', ' + CHI[t.c[1]] + ' cần thêm chi nào cho đủ tam hợp?', t3, CHI.filter(function (x, i) { return t.c.indexOf(i) < 0 || x === t3; }), 'Đủ bộ ' + t.c.map(function (x) { return CHI[x]; }).join(' ') + ', thành hành ' + t.h + '. Các chi cách nhau bốn bậc.'); }
        if (k === 5) { if (a === b) b = (a + 3) % 10; return cau('Người chữ ' + CAN[a] + ' gặp chữ ' + CAN[b] + ' thì gọi là gì?', B.than(a, b), Object.keys(THAN_Y).slice(0, 10), CAN[a] + ' là ' + amD(a) + ', ' + CAN[b] + ' là ' + amD(b) + '. ' + THAN_Y[B.than(a, b)]); }
        if (k === 6) return cau('Từ ' + gioChi(h) + ' là giờ gì?', CHI[h], CHI, 'Giờ ' + CHI[h] + ', con ' + CON_CHI[h] + '. Cứ hai tiếng một chi, bắt đầu từ Tý lúc 23 giờ.');
        return cau('Can nào hợp với ' + CAN[a] + '?', CAN[(a + 5) % 10], CAN.filter(function (x, i) { return i !== a; }), 'Hai can cách nhau năm bậc thì hợp. ' + CAN[a] + ' hợp ' + CAN[(a + 5) % 10] + ', sách nói hoá ' + B.haiCan(a, (a + 5) % 10)[0].hanh + '.');
      }
      ongDo(o, 'bat-tu', sinh, '<p>Chữ học hôm nay, mai quên một nửa. Mỗi ngày đố năm câu thì nhớ được lâu.</p>');
    }

    moNgan = nganKeo(g, [['la-so', 'Lá số', laSo, 'to-lich'], ['hom-nay', 'Hôm nay', homNay, 'mat-troi'], ['hai-nguoi', 'Hai người', haiNguoi, 'gia-dinh'], ['so-tra', 'Sổ tra', soTraBT, 'but-nghien'], ['do', 'Ông đố', doBT, 'hoc-tro']]);
  };
/* ===== Huyền Không phi tinh: năm ngăn, tám bài giảng. dung.mjs ghép vào menh-ly.js, sau khung và Bát Tự (dùng chung cuc, quat, giayVe…). ===== */
  U.dung['huyen-khong'] = (function () {
    var P = XN.hk, SON = P.SON, PH = [null, 'Bắc', 'Tây Nam', 'Đông', 'Đông Nam', 'Giữa nhà', 'Tây Bắc', 'Tây', 'Đông Bắc', 'Nam'], VT = ['', 'B', 'TN', 'Đ', 'ĐN', 'Giữa', 'TB', 'T', 'ĐB', 'N'];
    var VONG = [4, 9, 2, 7, 6, 1, 8, 3], BAY = [5, 6, 7, 8, 9, 1, 2, 3, 4]; // VONG: tám cung theo chiều kim đồng hồ, bắt đầu từ góc trên trái khi Nam ở trên

    /* Chín sao, ví như chín người trong làng cho dễ nhớ. y: lúc đang vụ, suy: lúc qua vụ */
    var SAO = [null,
      { ten: 'Nhất Bạch', co: 'Tham Lang', mau: ['trắng', '#fdfdf9'], ai: 'cậu học trò', anh: 'hoc-tro', y: 'Ham học, hay đi, quen biết rộng.', suy: 'Nghĩ nhiều, dễ sa đà chén rượu.' },
      { ten: 'Nhị Hắc', co: 'Cự Môn', mau: ['đen', '#1b1a18'], ai: 'bà cụ giữ nhà', anh: 'ba-cu', y: 'Tháo vát, giữ đất, vun cho con cháu.', suy: 'Người hay mệt, ốm vặt. Sách gọi là sao bệnh.' },
      { ten: 'Tam Bích', co: 'Lộc Tồn', mau: ['xanh biếc', '#2c7a78'], ai: 'anh mõ làng', anh: 'trong-hoi', y: 'Xông xáo, mở việc mới, nói to làm lớn.', suy: 'Ồn, cãi vã, dính chuyện giấy tờ.' },
      { ten: 'Tứ Lục', co: 'Văn Khúc', mau: ['xanh lục', '#1f6b52'], ai: 'người viết chữ', anh: 'but-nghien', y: 'Văn chương, giấy bút, việc đi xa.', suy: 'Lơ mơ, lòng dạ như gió.' },
      { ten: 'Ngũ Hoàng', co: 'Liêm Trinh', mau: ['vàng', '#f3b61f'], ai: 'cụ tiên chỉ ngồi giữa đình', anh: 'dinh-lang', y: 'Uy lớn, cả làng nghe.', suy: 'Cụ đang nghỉ mà ai khoan đục bên cạnh là cụ bực. Để yên là êm.' },
      { ten: 'Lục Bạch', co: 'Vũ Khúc', mau: ['trắng', '#fdfdf9'], ai: 'ông lý giữ cổng làng', anh: 'cong-lang', y: 'Có phép tắc, có quyền, nói là làm.', suy: 'Cứng quá, ít bạn.' },
      { ten: 'Thất Xích', co: 'Phá Quân', mau: ['đỏ', '#b3261a'], ai: 'cô hàng xén khéo miệng', anh: 'co-ban-hang', y: 'Buôn bán, ăn nói, tiền vào nhanh.', suy: 'Lỡ lời, mất đồ, tiền ra cũng nhanh.' },
      { ten: 'Bát Bạch', co: 'Tả Phụ', mau: ['trắng', '#fdfdf9'], ai: 'bác nông dân', anh: 'nguoi-cay-lua', y: 'Chắc chắn, tích góp, nhà đất.', suy: 'Chậm, ngại đổi thay.' },
      { ten: 'Cửu Tử', co: 'Hữu Bật', mau: ['tía', '#7b3f73'], ai: 'người thắp đèn hội', anh: 'den-long', y: 'Sáng, vui, nổi tiếng, việc cưới hỏi.', suy: 'Nóng, vội, chóng tàn.' }];
    var TT_Y = { 'vượng': [1, 'đang chính vụ'], 'sinh khí': [1, 'vụ kế tiếp, mầm đã nhú'], 'tiến khí': [1, 'còn xa nhưng đang tới'], 'thoái khí': [0, 'vừa hết vụ, còn ấm chỗ'], 'suy': [-1, 'đã nguội'], 'tử khí': [-1, 'ngoài vụ'], 'sát khí': [-1, 'ngoài vụ mà tính còn nóng'] };
    var CUC = {
      vuongSonVuongHuong: ['Vượng sơn vượng hướng', 1, 'Ai đứng đúng chỗ người ấy: sao lo người ở phía sau, sao lo của ở phía trước. Sách coi là thế tốt, hợp đất lưng tựa cao, trước mặt thoáng.'],
      thuongSonHaThuy: ['Thượng sơn hạ thủy', -1, 'Hai sao đổi chỗ cho nhau: người chạy ra trước, của chạy ra sau. Sách coi là kém trên đất thường. Gặp đất sau thoáng, trước cao thì lại thành khớp.'],
      songTinhDaoHuong: ['Song tinh đáo hướng', 0, 'Hai sao cùng kéo ra trước nhà. Sách nói lợi của, còn phần người thì cần thêm thế cao ở đằng xa phía trước.'],
      songTinhDaoToa: ['Song tinh đáo toạ', 0, 'Hai sao cùng về phía sau. Sách nói lợi người trong nhà, còn phần của thì cần sau nhà có khoảng thoáng.'],
      sonPhucNgam: ['Sơn bàn phục ngâm', -1, 'Sao núi ô nào cũng trùng số gốc của ô ấy, như người cứ ngồi mãi một chỗ. Sách coi là trì trệ.'],
      sonPhanNgam: ['Sơn bàn phản ngâm', -1, 'Sao núi ô nào cũng ngược số gốc, cộng lại thành 10. Sách coi là hay xáo động.'],
      huongPhucNgam: ['Hướng bàn phục ngâm', -1, 'Sao hướng ô nào cũng trùng số gốc của ô ấy. Sách coi là trì trệ, nhất là khi sao đã qua vụ.'],
      huongPhanNgam: ['Hướng bàn phản ngâm', -1, 'Sao hướng ô nào cũng ngược số gốc, cộng lại thành 10. Sách coi là hay xáo động.'],
      hopThapSon: ['Sơn tinh hợp thập', 1, 'Sao núi cộng sao vận bằng 10 ở cả chín ô. Sách coi là khí thông.'],
      hopThapHuong: ['Hướng tinh hợp thập', 1, 'Sao hướng cộng sao vận bằng 10 ở cả chín ô. Sách coi là khí thông.'],
      hopThapSonHuong: ['Sơn hướng hợp thập', 1, 'Sao núi cộng sao hướng bằng 10 ở cả chín ô.'],
      phuMauTamBan: ['Phụ mẫu tam ban quái', 1, 'Ô nào cũng đủ một trong ba bộ 1-4-7, 2-5-8, 3-6-9. Hiếm gặp, sách coi là thông cả ba nguyên.'],
      lienChauTamBan: ['Liên châu tam ban', 1, 'Ba sao trong mỗi ô là ba số liền nhau, như hạt xâu chuỗi. Cũng hiếm.']
    };
    var BON_THE = ['vuongSonVuongHuong', 'thuongSonHaThuy', 'songTinhDaoHuong', 'songTinhDaoToa'];
    /* Phòng trong nhà. Loại: H xem sao hướng (chỗ động), M xem sao sơn (chỗ tĩnh), B bếp, P chỗ phụ */
    var PHONG = {
      cua: ['Cửa chính', 'cong-lang', 'H', ['Cửa mở đúng chỗ sao đang tươi. Giữ lối vào sáng và quang.', 'Chỗ này bình thường. Đèn đủ sáng, lối vào gọn là được.', 'Sao ở cửa đã qua vụ. Đừng đập cửa: thêm ngọn đèn, dọn quang lối, có cửa phụ thì năng đi cửa phụ.']],
      khach: ['Phòng khách', 'am-tra', 'H', ['Chỗ hợp để đông người, chuyện trò. Bày bàn trà ở đây là đẹp.', 'Tiếp khách được. Thoáng và sáng thì khách vẫn khen.', 'Khách vẫn mời, chỉ nên bớt đồ, thêm cây xanh, mở cửa sổ.']],
      viec: ['Bàn học, làm việc', 'but-nghien', 'H', ['Ngồi đây làm việc thì được sao chống lưng.', 'Ngồi được. Lưng tựa tường, mặt nhìn ra khoảng thoáng.', 'Nếu xoay được bàn sang góc khác của phòng thì xoay. Không thì thêm đèn bàn, giữ gọn.']],
      bep: ['Bếp', 'bep-lua', 'B', ['Lửa bếp hợp với sao ở đây.', 'Bếp ở đây dùng được. Nhớ khói có lối thoát.', 'Sách không ưa lửa đặt cạnh sao này. Khỏi phá bếp: giữ thoáng, sạch, khoá ga sau khi nấu.']],
      ngu: ['Phòng ngủ', 'chong-tre-nho', 'M', ['Sao lo phần người đang khoẻ. Kê giường ở đây là hợp.', 'Ngủ ở đây bình thường. Tối, yên, mát là ngủ ngon.', 'Sao lo phần người ở đây đã nguội. Người yếu có phòng khác thì đổi; không thì giữ thoáng, ít đồ.']],
      tho: ['Bàn thờ', 'ban-tho-nho', 'M', ['Chỗ yên, sao đang vững. Hợp để thờ.', 'Đặt được. Cần sạch, trang nghiêm, xa chỗ ồn.', 'Bàn thờ đã yên vị thì không nên dời vì một con số. Giữ sạch, sáng, trang nghiêm.']],
      ve: ['Nhà vệ sinh', 'chum-nuoc', 'P', ['Sao đã nguội thì dành cho chỗ phụ, xếp vậy là khéo.', 'Ở đây cũng được. Khô, thoáng, sạch là chính.', 'Hơi phí một chỗ sao đang tươi. Có sẵn rồi thì giữ khô, đóng cửa, thêm quạt hút.']],
      kho: ['Kho, cầu thang', 'ro-ngo', 'P', ['Sao đã nguội thì để đồ, xếp vậy là khéo.', 'Để đồ ở đây được. Đừng chất cao quá đầu.', 'Hơi phí một chỗ sao đang tươi. Dọn bớt đồ là thấy khác.']]
    };

    function so1(n) { return le(Math.round(n * 10) / 10); }
    function eSao(s) { return HANH.indexOf(P.SAO_HANH[s]); }
    function vanNamTu(v) { return 1864 + (v - 1) * 20; }
    function tt(S, s) { return P.trangThai(s, S.nay.van); }
    function vienSao(s, lop) { var e = eSao(s); return '<b class="hk-sao nh-' + MH[e] + (lop ? ' ' + lop : '') + '">' + s + '</b>'; }
    function mocTT(S, s) { var t = tt(S, s); return moc(TT_Y[t][0], t); }
    function muc(S, s) { var t = tt(S, s); if (s === 5 && t !== 'vượng' && t !== 'sinh khí') return -1; if (TT_Y[t][0] > 0) return s === 2 && t === 'tiến khí' ? 0 : 1; return t === 'thoái khí' || s === 1 || s === 6 || s === 8 ? 0 : -1; }
    function diem(S, s) { return { 'vượng': 6, 'sinh khí': 5, 'tiến khí': 3, 'thoái khí': 2 }[tt(S, s)] || (s === 5 ? -2 : s === 1 || s === 6 || s === 8 ? 1 : 0); }
    function ben(S, c) { return c === 5 ? '' : c === S.b.cungHuong ? 'trước nhà' : c === S.b.cungToa ? 'sau nhà' : ''; }
    function tenNha(S) { return 'Toạ ' + SON[S.b.toa] + ' hướng ' + SON[S.b.huong]; }

    /* Xếp phòng `loai` vào cung `c`: trả {k, t} */
    function xep(S, loai, c) {
      var p = PHONG[loai], m = S.b.M[c], h = S.b.H[c], k;
      if (p[2] === 'H') k = muc(S, h); else if (p[2] === 'M') k = muc(S, m);
      else if (p[2] === 'P') k = Math.max(muc(S, h), muc(S, m)) > 0 ? -1 : muc(S, h) < 0 ? 1 : 0;
      else k = h === 5 ? -1 : [1, 0, 0, -1, 0][eSao(h)];
      return { k: k, t: p[3][1 - k] };
    }
    var HOP = ['hợp', 'tạm', 'nên lưu ý'];

    /* ----- Tinh bàn ----- */
    function thuTu(S, xoay) { var d = xoay ? VONG.indexOf(S.b.cungHuong) - 1 : 0, r = VONG.map(function (x, i) { return VONG[mod(i + d, 8)]; }); return [r[0], r[1], r[2], r[7], 5, r[3], r[6], r[5], r[4]]; }
    function banNha(S, o) {
      o = o || {}; var b = S.b, t = thuTu(S, o.xoay);
      function lop(s) { var z = tt(S, s); return z === 'vượng' ? ' hk-vuong' : TT_Y[z][0] > 0 ? ' hk-sinh' : ''; }
      return '<div class="hk-khung' + (o.an ? ' ' + o.an : '') + '"><p class="hk-dau">' + (o.xoay ? 'Trước nhà, ' + PH[b.cungHuong] : 'Nam') + '</p><div class="hk-ban">' + nhan(t, function (c) {
        var ph = Object.keys(S.phong).filter(function (k) { return S.phong[k] === c; });
        return '<button type="button" class="hk-o' + (c === b.cungHuong ? ' hk-huong' : c === b.cungToa ? ' hk-toa' : '') + '" data-g="cung:' + c + '" aria-label="' + PH[c] + (ben(S, c) ? ', ' + ben(S, c) : '') + ': sao sơn ' + b.M[c] + ', sao hướng ' + b.H[c] + ', sao vận ' + b.V[c] + ', sao năm ' + S.nien[c] + '"><small>' + PH[c] + (ben(S, c) ? '<i>' + ben(S, c) + '</i>' : '') + '</small><span class="hk-hai"><b class="hk-m' + lop(b.M[c]) + '">' + b.M[c] + '</b><b class="hk-h' + lop(b.H[c]) + '">' + b.H[c] + '</b></span><span class="hk-v">' + b.V[c] + '</span><span class="hk-n' + (S.nien[c] === 5 ? ' hk-nam5' : '') + '">năm ' + S.nien[c] + '</span>' + (ph.length ? '<span class="hk-ph">' + nhan(ph, function (k) { return canh(PHONG[k][1], 26, 22); }) + '</span>' : '') + '</button>';
      }) + '</div><p class="hk-dau">' + (o.xoay ? 'Sau nhà, ' + PH[b.cungToa] : 'Bắc') + '</p></div>';
    }
    /* Bàn một lớp số, cỡ nhỏ */
    function banNho(o, noi_, ghi) { return '<div class="hk-nho">' + nhan(P.HIEN, function (c) { return '<span class="' + (noi_ && noi_(o[c], c) || '') + '">' + o[c] + (ghi ? '<small>' + VT[c] + '</small>' : '') + '</span>'; }) + '</div>'; }

    /* ----- La kinh. goc: độ quay cả đĩa. lat: chữ lật cho dễ đọc (đĩa đứng yên) ----- */
    function vongSon(huong, goc, lat, to) {
      var s = '', toa = huong === null ? -1 : mod(huong + 12, 24);
      function chu(r, a, t, lop, mau) { var p = cuc(r, a), q = mod(a + goc, 360), z = lat ? (q > 90 && q < 270 ? a + 180 : a) : a; return '<text x="' + p[0] + '" y="' + p[1] + '" dy=".36em" class="' + lop + '" fill="' + (mau || '#1b1a18') + '" transform="rotate(' + z + ' ' + p + ')">' + t + '</text>'; }
      for (var i = 0; i < 24; i++) { var a = i * 15, f = to ? to(i) : i === huong ? ['#b3261a', '#fdfdf9'] : i === toa ? ['#7a4a2a', '#fdfdf9'] : P.DUONG[i] ? ['#fbe9bd', '#1b1a18'] : ['#fdfdf9', '#1b1a18']; s += '<g data-g="son:' + i + '" tabindex="-1" role="button" aria-label="Sơn ' + SON[i] + '"><path d="' + quat(118, 154, a - 7.5, a + 7.5) + '" fill="' + f[0] + '" stroke="#1b1a18" stroke-width="2.4"/>' + chu(136, a, SON[i], 'ml-sv-dam hk-c15', f[1]) + '</g>'; }
      [1, 8, 3, 4, 9, 2, 7, 6].forEach(function (c, i) { var a = i * 45; s += '<g data-g="sao:' + c + '" tabindex="-1" role="button" aria-label="Phía ' + PH[c] + '"><path d="' + quat(84, 118, a - 22.5, a + 22.5) + '" fill="' + MAU_H[eSao(c)] + '" stroke="#1b1a18" stroke-width="3"/>' + chu(101, a, PH[c], 'ml-sv-nho', CHU_H[eSao(c)]) + '</g>'; });
      for (var k = 0; k < 72; k++) { var u = cuc(154, k * 5), w = cuc(k % 9 ? 160 : 166, k * 5); s += '<path d="M' + u + 'L' + w + '" stroke="#1b1a18" stroke-width="' + (k % 9 ? 2 : 4) + '"/>'; }
      [0, 90, 180, 270].forEach(function (a) { s += chu(176, a, a + '°', 'ml-sv-nho'); });
      return '<g transform="rotate(' + goc + ')">' + s + '</g>';
    }
    function nhaTren(goc, mau) { return '<g transform="rotate(' + goc + ')"><path d="M-30 -34L31 -36L30 38L-31 36Z" fill="' + (mau || '#fbe9bd') + '" stroke="#1b1a18" stroke-width="5"/><path d="M-31 1L30 -1M-30 -34L0 0L31 -36M-31 36L0 0L30 38" fill="none" stroke="#1b1a18" stroke-width="2.6"/><path d="M-12 -36L12 -36" stroke="#b3261a" stroke-width="8"/><path d="M0 -44L0 -74M-9 -64L0 -78L9 -64" fill="none" stroke="#b3261a" stroke-width="6"/></g>'; }
    function diaNha(S) { var x = S.do === null ? S.b.huong * 15 : S.do; return '<svg class="ml-svg" viewBox="-190 -190 380 380" role="group" aria-label="' + tenNha(S) + '">' + vongSon(S.b.huong, 180, true) + nhaTren(x + 180) + '</svg>'; }

    /* ----- Lời giảng khi bấm ----- */
    function docSao(S, s) { var x = SAO[s], v = S.nay.van; return ['Sao ' + s + ', ' + x.ten, '<div class="ml-doi">' + canh(x.anh, 120, 100) + '<div><p>Tôi nhớ sao này là <b>' + x.ai + '</b>. ' + x.y + ' ' + 'Qua vụ thì: ' + x.suy.charAt(0).toLowerCase() + x.suy.slice(1) + '</p><p>Hành ' + P.SAO_HANH[s] + ', màu ' + x.mau[0] + ', nhà gốc ở ' + (s === 5 ? 'giữa' : 'phía ' + PH[s]) + '. Tên cổ là ' + x.co + '.</p></div></div><p>Trong vận ' + v + ': ' + mocTT(S, s) + ' ' + TT_Y[tt(S, s)][1] + '.</p>', 'day-tre']; }
    function docCap(a, b) { var c = P.capSao(a, b), qh = { 'hoà': 'cùng một hành', 'sinh': SAO[a].ten + ' nuôi ' + SAO[b].ten, 'được sinh': SAO[b].ten + ' nuôi ' + SAO[a].ten, 'khắc': SAO[a].ten + ' chế ' + SAO[b].ten, 'bị khắc': SAO[b].ten + ' chế ' + SAO[a].ten }[c.quanHe]; return '<p><b>' + a + ' gặp ' + b + (c.ten ? ', ' + c.ten : '') + '.</b> ' + c.y + '</p><p><b>Đời nay dùng:</b> ' + c.dung + '</p><p class="mo">' + c.hanh[0] + ' với ' + c.hanh[1] + ', ' + qh + (c.haDo ? '; đôi số Hà Đồ' : '') + (c.hopThap ? '; cộng thành 10' : '') + '.</p>'; }
    function docCung(S, c) {
      var b = S.b, ph = Object.keys(S.phong).filter(function (k) { return S.phong[k] === c; });
      function dong(ten, s, y) { return '<li>' + vienSao(s) + '<div><b>' + ten + '</b> ' + mocTT(S, s) + '<br>' + SAO[s].ai.charAt(0).toUpperCase() + SAO[s].ai.slice(1) + '. ' + (TT_Y[tt(S, s)][0] >= 0 ? SAO[s].y : SAO[s].suy) + (y ? ' <small>' + y + '</small>' : '') + '</div></li>'; }
      var n = S.nien[c], t = S.nguyet[c];
      return [PH[c] + (ben(S, c) ? ', ' + ben(S, c) : ''), '<ul class="hk-dong">' + dong('Sao hướng', b.H[c], 'Xem chuyện làm ăn, chỗ hay lui tới.') + dong('Sao sơn', b.M[c], 'Xem chuyện người, chỗ nằm nghỉ.') + '</ul>' + docCap(b.M[c], b.H[c]) +
        nhan(ph, function (k) { var x = xep(S, k, c); return '<p>' + moc(x.k, PHONG[k][0]) + ' ' + x.t + '</p>'; }) +
        '<p>Sao vận ' + b.V[c] + ' là nền của ô. Năm ' + S.nay.nam + ' có sao ' + n + ' ghé, tháng này sao ' + t + '. ' + (n === 5 || t === 5 ? 'Có Ngũ Hoàng: việc khoan đục ở đây gác lại được thì gác.' : n === 2 || t === 2 ? 'Có Nhị Hắc: giữ thoáng, sạch.' : n === S.nay.van ? 'Sao đang vụ ghé qua: năm nay năng dùng chỗ này.' : 'Không có gì phải để ý riêng.') + '</p>', 'xem-ngay-giup-lang'];
    }
    function docSon(i) { return ['Sơn ' + SON[i], '<p>Tâm ở <b>' + i * 15 + '°</b>, chạy từ ' + le(mod(i * 15 - 7.5, 360)) + '° đến ' + le(i * 15 + 7.5) + '°. Thuộc phía ' + PH[P.cungCua(i)] + ', cung ' + P.CUNG[P.cungCua(i)][0] + '.</p><p>' + P.LONG[P.longCua(i)] + ' nguyên long, ' + (P.DUONG[i] ? 'dương, sao bay xuôi' : 'âm, sao bay ngược') + '. Đối diện là ' + SON[mod(i + 12, 24)] + '. Sao thế: ' + P.THE[i] + '.</p>', 'chi-duong']; }
    function docVan(S, v) { var y = vanNamTu(v); return ['Vận ' + v + ', ' + y + ' đến ' + (y + 19), '<div class="ml-doi">' + canh(SAO[v].anh, 120, 100) + '<div><p>Hai mươi năm này sao ' + v + ', ' + SAO[v].ten + ', làm chủ: ' + SAO[v].ai + '. ' + SAO[v].y + '</p><p>Kế vụ là sao ' + (v % 9 + 1) + '. Vừa nghỉ là sao ' + (mod(v - 2, 9) + 1) + '.</p></div></div>', 'xep-nam-mau']; }

    /* ----- Bài 1: con rùa sông Lạc ----- */
    function rua() {
      var s = '<path d="M150 40Q148 4 180 4Q213 4 210 40Z" fill="#1f6b52" stroke="#1b1a18" stroke-width="5"/><circle cx="168" cy="18" r="4" fill="#fdfdf9"/><circle cx="192" cy="18" r="4" fill="#fdfdf9"/><path d="M172 27Q180 33 188 27" fill="none" stroke="#fdfdf9" stroke-width="3"/><path d="M60 80Q14 60 22 34Q52 24 90 62ZM300 80Q346 60 338 34Q308 24 270 62ZM62 320Q14 340 24 368Q56 376 92 340ZM298 320Q346 340 336 368Q304 376 268 340Z" fill="#1f6b52" stroke="#1b1a18" stroke-width="5"/><path d="M168 360Q182 384 176 398Q196 386 194 360Z" fill="#1f6b52" stroke="#1b1a18" stroke-width="4"/><path d="M96 38L264 36Q334 60 338 116L336 286Q326 346 262 364L98 366Q30 344 24 286L22 114Q34 56 96 38Z" fill="#1f6b52" stroke="#1b1a18" stroke-width="7"/>';
      P.HIEN.forEach(function (c, i) {
        var X = 42 + (i % 3) * 94, Y = 62 + Math.floor(i / 3) * 94, le_ = c % 2, d_ = c === 5 ? [[0, 0], [-14, 0], [14, 0], [0, -14], [0, 14]] : [];
        if (c !== 5) for (var k = 0; k < c; k++) { var cot = c > 6 ? 5 : c > 4 ? 3 : c, h = Math.floor(k / cot), nn = Math.min(cot, c - h * cot); d_.push([(k % cot - (nn - 1) / 2) * 13, h * 13 - (c > cot ? 6 : 0)]); }
        s += '<g data-g="sao:' + c + '" data-c="' + c + '" class="hk-lac" tabindex="0" role="button" aria-label="Số ' + c + ', phía ' + PH[c] + '"><path d="M' + X + ' ' + (Y + 2) + 'L' + (X + 87) + ' ' + Y + 'L' + (X + 86) + ' ' + (Y + 88) + 'L' + (X + 1) + ' ' + (Y + 86) + 'Z" fill="#fdfdf9" stroke="#1b1a18" stroke-width="4"/><text x="' + (X + 44) + '" y="' + (Y + 34) + '" class="ml-sv-to">' + c + '</text>' + nhan(d_, function (q) { return '<circle cx="' + (X + 44 + q[0] * (c === 5 ? .75 : 1)) + '" cy="' + (Y + 53 + q[1] * (c === 5 ? .62 : 1)) + '" r="4.2" fill="' + (le_ ? '#fdfdf9' : '#1b1a18') + '" stroke="#1b1a18" stroke-width="2.6"/>'; }) + '<text x="' + (X + 44) + '" y="' + (Y + 80) + '" class="ml-sv-nho">' + (c === 5 ? 'giữa' : PH[c]) + '</text></g>';
      });
      return '<svg class="ml-svg" viewBox="8 -2 344 404" role="group" aria-label="Rùa sông Lạc, chín số trên mai, Nam ở trên">' + s + '</svg><div class="hang hk-giua">' + nut + '" data-cong>Cộng thử một hàng</button></div><p class="hk-tong" role="status">Hàng nào cũng ra cùng một số. Bạn thử xem.</p>';
    }
    var HANG15 = [[4, 9, 2], [3, 5, 7], [8, 1, 6], [4, 3, 8], [9, 5, 1], [2, 7, 6], [4, 5, 6], [2, 5, 8]];

    /* ----- Bài 4: xem sao bay ----- */
    function ganBay(S, s) {
      var o = $('.hk-bay', s), lop = 'V', i = 0, hen;
      function du() { var b = S.b; return lop === 'V' ? { giua: b.van, thuan: true, o: b.V } : lop === 'M' ? { giua: b.son.giua, thuan: b.son.thuan, o: b.M } : { giua: b.hg.giua, thuan: b.hg.thuan, o: b.H }; }
      function toa(c) { var k = P.HIEN.indexOf(c); return [(k % 3) + .5, Math.floor(k / 3) + .5]; }
      function ve() {
        var x = du(), c = BAY[i], loi = i === 0 ? 'Sao ' + x.giua + ' vào giữa. ' + (lop === 'V' ? 'Lớp nền thì lúc nào cũng bay xuôi.' : x.thuan ? 'Lớp này bay xuôi, số tăng dần.' : 'Lớp này bay ngược, số giảm dần.') : 'Bước ' + (i + 1) + ': sang ' + PH[c] + ', ' + (x.thuan ? 'thêm' : 'bớt') + ' một thành <b>' + x.o[c] + '</b>.' + (Math.abs(x.o[c] - x.o[BAY[i - 1]]) === 8 ? ' Hết chín thì quay vòng.' : '');
        o.innerHTML = '<div class="hang">' + nhan([['V', 'Lớp vận'], ['M', 'Lớp sơn'], ['H', 'Lớp hướng']], function (z) { return nut + ' gon' + (z[0] === lop ? ' chon' : '') + '" data-lop="' + z[0] + '" aria-pressed="' + (z[0] === lop) + '">' + z[1] + '</button>'; }) + '</div><div class="hk-san"><div class="hk-luoi">' + nhan(P.HIEN, function (q) { var k = BAY.indexOf(q); return '<span class="' + (k === i ? 'nay' : k < i ? 'qua' : '') + '"><small>' + PH[q] + '</small>' + (k <= i ? '<b>' + x.o[q] + '</b>' : '') + '</span>'; }) + '</div><svg viewBox="0 0 3 3" preserveAspectRatio="none" aria-hidden="true"><path d="M' + BAY.slice(0, i + 1).map(toa).join('L') + '" fill="none" stroke="#b3261a" stroke-width="5" vector-effect="non-scaling-stroke"/></svg></div><p class="hk-loi-bay" role="status">' + loi + '</p><div class="hang">' + (i < 8 ? nut + ' chinh" data-buoc>Bay một bước</button>' + nut + '" data-het>Bay một mạch</button>' : nut + ' chinh" data-lai>Xem lại từ đầu</button>') + '</div>';
        $$('[data-lop]', o).forEach(function (b) { b.onclick = function () { clearInterval(hen); lop = b.dataset.lop; i = 0; ve(); }; });
        function nhay(sel, f) { var b = $(sel, o); if (b) b.onclick = f; }
        nhay('[data-buoc]', function () { clearInterval(hen); i++; ve(); }); nhay('[data-lai]', function () { i = 0; ve(); });
        nhay('[data-het]', function () { clearInterval(hen); if (matchMedia('(prefers-reduced-motion:reduce)').matches) { i = 8; ve(); return; } hen = setInterval(function () { if (i >= 8 || !d.contains(o)) return clearInterval(hen); i++; ve(); }, 700); });
      }
      ve();
    }
    function viSao(S) {
      var b = S.b;
      function buoc(ten, z, cung) { return '<li><b>' + ten + ':</b> sao vận ở phía ' + PH[cung] + ' là ' + z.goc + '. ' + (z.goc === 5 ? 'Số 5 không có nhà riêng nên mượn nhà của sao ' + b.van + '. ' : '') + 'Trong nhà gốc ấy, sơn cùng nguyên long là ' + SON[z.muon] + ', thuộc ' + (z.thuan ? 'dương nên bay xuôi' : 'âm nên bay ngược') + '.' + (z.the ? ' Dùng thế quái nên thay bằng sao ' + z.giua + '.' : '') + ' Đưa sao ' + z.giua + ' vào giữa.</li>'; }
      return '<ul class="ml-y"><li><b>Lớp vận:</b> đưa sao ' + b.van + ' vào giữa, bay xuôi.</li>' + buoc('Lớp sơn', b.son, b.cungToa) + buoc('Lớp hướng', b.hg, b.cungHuong) + '<li><b>Đường bay:</b> giữa, Tây Bắc, Tây, Đông Bắc, Nam, Bắc, Tây Nam, Đông, Đông Nam.</li></ul>';
    }

    /* ----- Bài 6: cảnh đất hợp với thế nhà ----- */
    var THE_DAT = { vuongSonVuongHuong: ['nui', 'nuoc'], thuongSonHaThuy: ['nuoc', 'nui'], songTinhDaoHuong: ['', 'nuoc nui'], songTinhDaoToa: ['nui nuoc', ''] };
    function canhDat(k) {
      var t = THE_DAT[k]; function b(s) { return s ? nhan(s.split(' '), function (x) { return '<span>' + canh(x === 'nui' ? 'nui-non' : 'ao-nuoc', 120, 60) + '<small>' + (x === 'nui' ? 'cao' : 'thoáng') + '</small></span>'; }) : '<span><small>tuỳ đất</small></span>'; }
      return '<div class="hk-dat"><div class="hk-sau">' + b(t[0]) + '<b>Sau nhà</b></div><div class="hk-nha">' + canh('nha-ngoi', 150, 104) + '</div><div class="hk-truoc">' + b(t[1]) + '<b>Trước nhà</b></div></div>';
    }
    function noiVuong(S) {
      var v = S.nay.van, h = S.b.H.indexOf(v, 1), m = S.b.M.indexOf(v, 1);
      return 'Vận ' + v + ' này, sao ' + v + ' của lớp hướng nằm ở <b>' + (h === 5 ? 'giữa nhà' : 'phía ' + PH[h]) + '</b>' + (h === 5 ? ', sách gọi là bị nhốt; giữa nhà nên để thoáng, có ánh sáng' : ', chỗ ấy nên thoáng, sáng, hay lui tới') + '. Sao ' + v + ' của lớp sơn nằm ở <b>' + (m === 5 ? 'giữa nhà' : 'phía ' + PH[m]) + '</b>' + (m === 5 ? '.' : ', chỗ ấy hợp với vật cao, tường chắc, giường nằm.');
    }

    /* ----- Bài 8: gợi ý xếp chỗ ----- */
    function goiY(S) {
      function top(a, n) { return VONG.slice().sort(function (x, y) { return diem(S, a[y]) - diem(S, a[x]); }).slice(0, n); }
      var h = top(S.b.H, 2), m = top(S.b.M, 2), n5 = S.nien.indexOf(5, 1), xau = VONG.filter(function (c) { var t = [S.b.M[c], S.b.H[c]].sort().join(''); return t === '25' || t === '55'; });
      function ds(a) { return a.map(function (c) { return PH[c]; }).join(', rồi tới '); }
      return '<ol class="ml-viec"><li><b>Mở cho thoáng: ' + ds(h) + '</b><br>Sao hướng ở đó tươi nhất. Kê bàn làm việc, để lối đi, mở cửa sổ.</li><li><b>Nằm nghỉ: ' + ds(m) + '</b><br>Sao sơn ở đó vững nhất. Hợp giường ngủ, tủ cao, tường đặc.</li><li><b>Giữ yên: ' + (n5 === 5 ? 'giữa nhà' : PH[n5]) + (xau.length ? ' và ' + ds(xau) : '') + '</b><br>' + (n5 === 5 ? 'Giữa nhà' : 'Phía ' + PH[n5]) + ' có Ngũ Hoàng ghé trong năm ' + S.nay.nam + '.' + (xau.length ? ' ' + ds(xau) + ' có cặp sao sách dặn để ý.' : '') + ' Chỉ là đừng khoan đục khi chưa cần, chứ vẫn ở, vẫn quét dọn như thường.</li></ol>';
    }

    /* Mặt bằng nhà: vẽ thẳng lên canvas, ảnh không rời máy */
    function matBang(S, o) {
      var kieu = 'ong', anh = null, tam = [.5, .5], quay = 180, co = 1;
      o.innerHTML = '<div class="hang">' + nhan([['ong', 'Nhà ống'], ['vuong', 'Nhà vuông']], function (z) { return nut + ' gon" data-kieu="' + z[0] + '">' + z[1] + '</button>'; }) + '<label class="nut gon hk-tep">Ảnh mặt bằng của bạn<input type="file" accept="image/*"></label></div><canvas class="hk-mb" width="720" height="900" role="img" aria-label="Tám phương đặt lên mặt bằng nhà"></canvas><p class="mo">Chạm vào hình để đặt tâm nhà. Xoay mũi tên đỏ cho chỉ đúng về phía mặt tiền. Ảnh chỉ mở trên máy bạn, không gửi đi đâu.</p><label>Mũi tên mặt tiền<input type="range" min="0" max="359" step="1" value="180" data-quay></label><div class="hang">' + nut + '" data-tai>Tải hình này về</button></div>';
      var cv = $('canvas', o), x = cv.getContext('2d');
      function ve() {
        var W = 720, h = anh ? Math.min(1000, Math.round(W * anh.height / anh.width)) : 900, w = W, L = 0; if (anh) { w = Math.min(W, h * anh.width / anh.height); L = (W - w) / 2; }
        cv.width = W; cv.height = h; x.fillStyle = '#f3f3ee'; x.fillRect(0, 0, W, h); x.lineJoin = 'round';
        if (anh) x.drawImage(anh, L, 0, w, h);
        else { var a = kieu === 'ong' ? [220, 70, 280, 760] : [90, 170, 540, 560]; x.fillStyle = '#fdfdf9'; x.fillRect.apply(x, a); x.strokeStyle = '#1b1a18'; x.lineWidth = 12; x.strokeRect.apply(x, a); x.fillStyle = '#b3261a'; x.fillRect(320, a[1] + a[3] - 8, 80, 16); }
        var tx = tam[0] * W, ty = tam[1] * h, H0 = S.do === null ? S.b.huong * 15 : S.do, R = Math.hypot(W, h);
        function goc(b_) { return (quay + b_ - H0 - 90) * Math.PI / 180; }
        for (var i = 0; i < 8; i++) { var g1 = goc(i * 45 + 22.5); x.beginPath(); x.moveTo(tx, ty); x.lineTo(tx + R * Math.cos(g1), ty + R * Math.sin(g1)); x.strokeStyle = 'rgba(253,253,249,.85)'; x.lineWidth = 9; x.stroke(); x.strokeStyle = '#1b1a18'; x.lineWidth = 4; x.stroke(); }
        [1, 8, 3, 4, 9, 2, 7, 6].forEach(function (c, i) {
          var g1 = goc(i * 45), cx = Math.cos(g1), sy = Math.sin(g1), r = Math.min(cx > .01 ? (W - 72 - tx) / cx : cx < -.01 ? (72 - tx) / cx : 1e4, sy > .01 ? (h - 48 - ty) / sy : sy < -.01 ? (48 - ty) / sy : 1e4), X = tx + Math.max(90, r) * cx, Y = ty + Math.max(90, r) * sy, v = S.b.H[c] === S.nay.van;
          x.fillStyle = v ? '#b3261a' : '#fdfdf9'; x.strokeStyle = '#1b1a18'; x.lineWidth = 4; x.fillRect(X - 68, Y - 42, 136, 84); x.strokeRect(X - 68, Y - 42, 136, 84); x.fillStyle = v ? '#fdfdf9' : '#1b1a18'; x.textAlign = 'center'; x.font = '700 23px "Be Vietnam Pro", sans-serif'; x.fillText(PH[c], X, Y - 12); x.font = '800 34px Phudu, sans-serif'; x.fillText(S.b.M[c] + ' · ' + S.b.H[c], X, Y + 28);
        });
        var gh = goc(H0), z = 130; x.strokeStyle = x.fillStyle = '#b3261a'; x.lineWidth = 10; x.beginPath(); x.moveTo(tx, ty); x.lineTo(tx + z * Math.cos(gh), ty + z * Math.sin(gh)); x.stroke(); x.beginPath(); [[z + 34, 0], [z - 6, -22], [z - 6, 22]].forEach(function (q, i) { x[i ? 'lineTo' : 'moveTo'](tx + q[0] * Math.cos(gh) - q[1] * Math.sin(gh), ty + q[0] * Math.sin(gh) + q[1] * Math.cos(gh)); }); x.fill(); x.beginPath(); x.arc(tx, ty, 13, 0, 7); x.fillStyle = '#f3b61f'; x.fill(); x.strokeStyle = '#1b1a18'; x.lineWidth = 5; x.stroke();
        $$('[data-kieu]', o).forEach(function (b) { b.classList.toggle('chon', !anh && b.dataset.kieu === kieu); });
      }
      cv.onclick = function (e) { var r = cv.getBoundingClientRect(); tam = [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; ve(); };
      $$('[data-kieu]', o).forEach(function (b) { b.onclick = function () { kieu = b.dataset.kieu; anh = null; tam = [.5, .5]; ve(); }; });
      $('[data-quay]', o).oninput = function () { quay = so(this.value); ve(); };
      $('input[type=file]', o).onchange = function () { var t = this.files[0]; if (!t) return; var u = URL.createObjectURL(t), i = new Image(); i.onload = function () { anh = i; tam = [.5, .5]; ve(); URL.revokeObjectURL(u); }; i.onerror = function () { URL.revokeObjectURL(u); $('.mo', o).textContent = 'Máy không mở được tệp này. Bạn chọn ảnh JPG hoặc PNG giúp tôi.'; }; i.src = u; };
      $('[data-tai]', o).onclick = function () { cv.toBlob(function (b) { U.taiTep('mat-bang-phi-tinh.png', 'image/png', b); }, 'image/png'); };
      choChu().then(ve); ve();
    }

    /* ----- Tám bài ----- */
    function baiHK(S, mo, doiPhong) {
      var b = S.b, v = S.nay.van, dd = S.do === null ? null : P.doDo(S.do), ai = S.mau ? 'Căn nhà mẫu' : 'Nhà bạn', the_ = b.cuc.filter(function (k) { return BON_THE.indexOf(k) >= 0; })[0], khac = b.cuc.filter(function (k) { return BON_THE.indexOf(k) < 0; }), n5 = S.nien.indexOf(5, 1);
      return [
        { ten: 'Chín ô trên lưng rùa', dang: 'day-tre', loi: '<p>Chuyện xưa kể: có con rùa nổi lên ở sông Lạc, trên mai có chín cụm chấm. Người ta chép lại thành chín ô.</p><p>Cả môn này xây trên chín ô ấy. Thuộc nó là bạn đi được nửa đường rồi.</p>', than: rua(), nho: 'Đội chín, đi một; trái ba, phải bảy; hai bốn làm vai; sáu tám làm chân; năm ở giữa lòng.',
          sau: bang(['Số', 'Phía', 'Cung', 'Hành', 'Sao'], [1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (c) { return ['<b>' + c + '</b>', PH[c], P.CUNG[c][0], P.SAO_HANH[c], SAO[c].ten]; })),
          thu: { hoi: 'Bản đồ này đặt Nam ở trên. Vậy số 3, phía Đông, nằm bên nào?', chon: ['Bên trái', 'Bên phải', 'Bên dưới'], dung: 0, giai: 'Người xưa ngồi quay mặt về Nam, nên Nam ở trên, Đông ở tay trái. Ngược với bản đồ địa lý bạn học ở trường.' },
          gan: function (s) { var k = -1; $('[data-cong]', s).onclick = function () { k = (k + 1) % 8; var h = HANG15[k]; $$('.hk-lac', s).forEach(function (x) { x.classList.toggle('hk-sang', h.indexOf(so(x.getAttribute('data-c'))) >= 0); }); $('.hk-tong', s).innerHTML = '<b>' + h.join(' + ') + ' = 15</b>'; }; } },

        { ten: 'Mặt nhà nhìn về đâu', dang: 'chi-duong', loi: '<p>Đứng trong nhà, nhìn thẳng ra mặt tiền: đó là <b>hướng</b>. Phía sau lưng là <b>toạ</b>.</p><p>' + ai + ' nhìn về <b>' + PH[b.cungHuong] + '</b>, đúng vạch ' + SON[b.huong] + '. Lưng tựa ' + PH[b.cungToa] + ', vạch ' + SON[b.toa] + '.</p>', than: diaNha(S) + '<p class="mo">Vòng tròn chia 24 vạch gọi là 24 sơn, mỗi sơn 15 độ. Bấm vào từng vạch để xem.</p>' + (dd ? '<p>' + loiDo(dd) + '</p>' : '<p>Bạn mới chọn hướng, chưa đo số độ. Ba vạch trong cùng một phía có thể ra hai bàn khác nhau, nên có la bàn thì đo cho chắc.</p>') + '<div class="hang">' + nut + '" data-mo="la-ban">Đo bằng la bàn</button></div>', nho: 'Mặt nhìn là hướng, lưng tựa là toạ.',
          thu: { hoi: 'Nhà mặt phố, cửa nhìn ra đường ở phía Tây. Toạ của nhà là phía nào?', chon: ['Tây', 'Đông', 'Bắc'], dung: 1, giai: 'Hướng Tây thì lưng ở Đông. Toạ với hướng luôn đối nhau.' }, gan: function (s) { $('[data-mo]', s).onclick = function () { mo('la-ban'); }; } },

        { ten: 'Nhà thuộc vụ nào', dang: 'xep-nam-mau', loi: '<p>Đồng ruộng có vụ, sao cũng có vụ. Mỗi vụ hai mươi năm, gọi là <b>vận</b>. Chín vận quay hết một vòng là 180 năm.</p><p>' + ai + ' lập bàn theo vận <b>' + S.b.van + '</b>. Bây giờ đang là vận <b>' + v + '</b>' + (v === S.b.van ? ', nên sao và nhà đang cùng vụ.' : ', nên bàn thì theo lúc xây, còn sao nào mạnh thì xem theo bây giờ.') + '</p>',
          than: '<div class="ml-van" tabindex="0">' + nhan([1, 2, 3, 4, 5, 6, 7, 8, 9], function (k) { return '<button type="button" data-g="van:' + k + '" class="' + (k === v ? 'ml-day' : '') + '"><small>' + vanNamTu(k) + '</small><b class="nh-' + MH[eSao(k)] + '">' + k + '</b>' + canh(SAO[k].anh, 50, 42) + '<small>' + SAO[k].ten + '</small><small>' + (k === S.b.van ? 'vụ của nhà' : k === v ? 'bây giờ' : '') + '</small></button>'; }) + '</div><h4>Lúc này sao nào đang vụ</h4><ul class="hk-vu">' + nhan([0, 1, 2, 3, 4, 5, 6, 7, 8], function (k) { var s = mod(v - 1 + k, 9) + 1; return '<li><button type="button" data-g="sao:' + s + '">' + vienSao(s) + '<span>' + tt(S, s) + '</span></button></li>'; }) + '</ul><p class="mo">Đếm từ vận hiện tại: đúng số là vượng, hai số kế là sắp tới, số liền trước vừa qua. Có phái chia khác đôi chút.</p>',
          nho: 'Đúng vụ là vượng, kế vụ là sinh, vừa qua là thoái, xa rồi là suy.', thu: { hoi: 'Nhà dọn vào năm 2015 thì lập bàn theo vận mấy?', chon: ['Vận 7', 'Vận 8', 'Vận 9'], dung: 1, giai: 'Vận 8 chạy từ 2004 đến 2023. Từ Lập Xuân 2024 mới sang vận 9.' } },

        { ten: 'Sao bay thế nào', dang: 'ngam-trang', loi: '<p>Gọi là bay chứ thật ra là đếm. Đặt một số vào giữa, rồi đi theo một đường không đổi, mỗi bước thêm một hoặc bớt một.</p><p>Bạn bấm từng bước, xem ba vòng là tự làm được trên giấy.</p>', than: '<div class="hk-bay"></div>', sau: viSao(S), nho: 'Giữa ra Tây Bắc, sang Tây, về Đông Bắc, lên Nam, xuống Bắc, qua Tây Nam, tới Đông, đậu Đông Nam.',
          thu: { hoi: 'Sao 9 ở giữa, bay xuôi. Bước đầu tiên sang Tây Bắc là số mấy?', chon: ['8', '10', '1'], dung: 2, giai: 'Hết chín thì quay lại một. Chỉ có chín sao thôi.' }, gan: function (s) { ganBay(S, s); } },

        { ten: 'Đọc một ô', dang: 'thuy-dinh-trong', loi: '<p>Mỗi ô có ba số. Bên trái là <b>sao sơn</b>, lo phần người. Bên phải là <b>sao hướng</b>, lo phần làm ăn. Số giữa là nền.</p><p>Đọc hai số trên cùng lúc, như nghe hai người nói chuyện.</p>', than: '<div class="hk-chon" role="group" aria-label="Chọn phía"></div><div class="hk-doc"></div>', nho: 'Trái người, phải của, giữa là nền.',
          sau: '<p>Cặp sao trong từng ô của bàn này:</p>' + bang(['Phía', 'Sơn', 'Hướng', 'Cặp', 'Năm'], [5].concat(VONG).map(function (c) { var q = P.capSao(b.M[c], b.H[c]), r = ['<b>' + PH[c] + '</b>' + (ben(S, c) ? '<br><small>' + ben(S, c) + '</small>' : ''), b.M[c] + ' <small>' + tt(S, b.M[c]) + '</small>', b.H[c] + ' <small>' + tt(S, b.H[c]) + '</small>', (q.ten ? '<b>' + q.ten + '.</b> ' : '') + q.y, S.nien[c]]; if (c === b.cungHuong) r.lop = 'noi'; return r; })),
          thu: { hoi: 'Bạn muốn kê bàn làm việc. Nhìn sao nào trước?', chon: ['Sao sơn, bên trái', 'Sao hướng, bên phải', 'Sao vận, ở giữa'], dung: 1, giai: 'Việc làm ăn, chỗ hay lui tới thì xem sao hướng. Chỗ nằm ngủ mới xem sao sơn trước.' },
          gan: function (s) { var c = b.cungHuong, h = $('.hk-chon', s), z = $('.hk-doc', s); function ve() { h.innerHTML = nhan(P.HIEN, function (q) { return '<button type="button" data-q="' + q + '" aria-pressed="' + (q === c) + '">' + (q === 5 ? 'Giữa' : PH[q]) + '</button>'; }); $$('[data-q]', h).forEach(function (x) { x.onclick = function () { c = so(x.dataset.q); ve(); }; }); var r = docCung(S, c); z.innerHTML = '<div class="hk-phong-to"><span class="hk-ghi">người</span><b>' + b.M[c] + '</b><b>' + b.H[c] + '</b><span class="hk-ghi">của</span><i>' + b.V[c] + '</i><small>nền</small></div><h4>' + r[0] + '</h4>' + r[1]; } ve(); } },

        { ten: 'Thế nhà, thế đất', dang: 'cham-cay', loi: '<p>Xem số xong phải bước ra cửa nhìn đất. Phía sau có gì cao, phía trước có gì thoáng.</p><p>Ở phố thì <b>cao</b> là nhà tầng, tường, cây to. <b>Thoáng</b> là đường, sân, hồ. ' + (the_ ? ai + ' ở thế <b>' + CUC[the_][0] + '</b>.' : ai + ' không rơi vào bốn thế thường gặp.') + '</p>',
          than: (the_ ? canhDat(the_) + '<p>' + moc(CUC[the_][1], CUC[the_][0]) + ' ' + CUC[the_][2] + '</p><p class="mo">Hình trên là đất sách mong có cho thế này. Đất thật khác hình cũng là chuyện thường.</p>' : '') + (khac.length ? '<ul class="ml-qh">' + nhan(khac, function (k) { return '<li>' + moc(CUC[k][1], CUC[k][0]) + '<p>' + CUC[k][2] + '</p></li>'; }) + '</ul>' : '') + (S.b.van !== v ? '<p>Thế này tính theo vận ' + S.b.van + ', lúc lập nhà. ' + noiVuong(S) + '</p>' : '<p>' + noiVuong(S) + '</p>') + '<p>' + thanhMon(S) + '</p>', nho: 'Sao người cần chỗ tựa, sao của cần chỗ thoáng.',
          thu: { hoi: 'Nhà phố thì cái gì được coi như “nước” trước cửa?', chon: ['Con đường xe chạy', 'Toà nhà cao đối diện', 'Bức tường rào'], dung: 0, giai: 'Đường có xe người qua lại, là chỗ động và thoáng, sách coi như dòng nước. Nhà cao thì coi như núi.' } },

        { ten: 'Khách ghé từng năm', dang: 'ngay-tot', loi: '<p>Bàn của nhà thì đứng yên, còn mỗi năm lại có chín vị khách đổi chỗ ngồi. Năm ' + S.nay.nam + ', sao ' + S.nay.nien + ' ngồi giữa.</p><p>Vị cần nhường là <b>Ngũ Hoàng</b>, năm nay ở <b>' + (n5 === 5 ? 'giữa nhà' : PH[n5]) + '</b>. Nhường nghĩa là đừng khoan đục, chứ không phải dọn đi.</p>',
          than: '<div class="hk-hai-ban"><div><h4>Năm ' + S.nay.nam + '</h4>' + banNho(S.nien, to5, 1) + '</div><div><h4>Tháng này</h4>' + banNho(S.nguyet, to5, 1) + '</div></div><p class="mo">Đỏ là số 5, xám là số 2. Năm đổi ở Lập Xuân, tháng đổi ở ngày tiết.</p><div class="hang">' + nut + '" data-mo="sao-nam">Xem cả năm và mười hai tháng</button></div>', nho: 'Năm vào nhà nào, nhà ấy đừng động thổ.',
          thu: { hoi: 'Đang sửa nhà dở thì phát hiện chỗ đó có Ngũ Hoàng năm nay. Làm gì?', chon: ['Bỏ dở, sang năm làm tiếp', 'Làm tiếp cho gọn, giữ an toàn', 'Bán nhà'], dung: 1, giai: 'Nhà dở dang vừa dột vừa nguy hiểm. Sách dặn tránh lúc mới bắt đầu; đã làm rồi thì làm cho nhanh, cho chắc.' }, gan: function (s) { $('[data-mo]', s).onclick = function () { mo('sao-nam'); }; } },

        { ten: 'Đặt lên nhà mình', dang: 'cho', loi: '<p>Giờ bạn làm thầy. Chọn một phòng rồi chạm vào ô để đặt. Tôi ngồi cạnh nhắc.</p><p>Nhớ một điều: phòng nào cũng sửa được bằng đèn, cửa sổ, cái chổi. Không có ô nào phải đập tường.</p>',
          than: '<div class="hk-phong"></div><h4>Ba gợi ý cho căn này</h4>' + goiY(S) + '<h4>Đặt tám phương lên mặt bằng</h4><div class="hk-mat-bang"></div>', nho: 'Chỗ động xem hướng, chỗ tĩnh xem sơn, chỗ phụ nhường sao đã nguội.', gan: function (s) { xepPhong(S, $('.hk-phong', s), doiPhong); matBang(S, $('.hk-mat-bang', s)); } }
      ];
    }
    function to5(n) { return n === 5 ? 'hk-do' : n === 2 ? 'hk-xam' : ''; }
    function thanhMon(S) { var m = S.b.mon.filter(function (x) { return x.dung; }); return m.length ? '<b>Thành môn</b>, tức cửa phụ sách cho là mượn được khí, nằm ở ' + m.map(function (x) { return PH[x.cung] + ' (' + SON[x.son] + ', cửa ' + x.loai + ')'; }).join(' và ') + '. Có lối đi hay cửa sổ ở đó thì năng mở.' : '<b>Thành môn:</b> vận ' + S.b.van + ' không có cửa phụ dùng được cho hướng ' + SON[S.b.huong] + '.'; }
    function loiDo(x) { return '<b>' + so1(x.do) + '°</b> rơi vào sơn <b>' + SON[x.son] + '</b>, lệch tâm ' + so1(Math.abs(x.lech)) + '°. ' + (x.khongVong ? 'Sát ranh với ' + SON[x.ke] + ', sách gọi là ' + x.khongVong + ' không vong. Tay run một chút là sang bàn khác: bạn đo lại vài lần, tránh xa sắt thép.' : x.kiem ? 'Ngả sang ' + SON[x.ke] + ' nên gọi là kiêm hướng. Phái Thẩm thị dùng thế quái cho trường hợp này.' : 'Gọn giữa vạch, là chính hướng.'); }

    function xepPhong(S, o, doiPhong) {
      var chonP = Object.keys(PHONG).filter(function (k) { return !S.phong[k]; })[0] || 'cua';
      function ve() {
        var da = Object.keys(PHONG).filter(function (k) { return S.phong[k]; });
        o.innerHTML = '<div class="hk-the-phong">' + nhan(Object.keys(PHONG), function (k) { return '<button type="button" data-p="' + k + '" aria-pressed="' + (k === chonP) + '" class="' + (S.phong[k] ? 'da' : '') + '">' + canh(PHONG[k][1], 44, 36) + '<span>' + PHONG[k][0] + '</span></button>'; }) + '</div><p class="hk-nhac">Đang cầm: <b>' + PHONG[chonP][0] + '</b>. Chạm vào ô nó đang nằm.</p><div class="hk-dat-phong">' + nhan(P.HIEN, function (c) { var x = xep(S, chonP, c), p = Object.keys(S.phong).filter(function (k) { return S.phong[k] === c; }); return '<button type="button" data-c="' + c + '" class="k' + (1 - x.k) + '"><b>' + PH[c] + '</b><small>' + HOP[1 - x.k] + '</small><span>' + nhan(p, function (k) { return canh(PHONG[k][1], 34, 28); }) + '</span></button>'; }) + '</div>' + (da.length ? '<ul class="ml-qh">' + nhan(da, function (k) { var x = xep(S, k, S.phong[k]); return '<li>' + moc(x.k, HOP[1 - x.k]) + ' <b>' + PHONG[k][0] + '</b> ở ' + PH[S.phong[k]] + ' <button type="button" class="hk-bo" data-bo="' + k + '" aria-label="Nhấc ' + PHONG[k][0] + ' ra">nhấc ra</button><p>' + x.t + '</p></li>'; }) + '</ul>' : '');
        $$('[data-p]', o).forEach(function (b) { b.onclick = function () { chonP = b.dataset.p; ve(); }; });
        $$('[data-c]', o).forEach(function (b) { b.onclick = function () { S.phong[chonP] = so(b.dataset.c); var ke = Object.keys(PHONG).filter(function (k) { return !S.phong[k]; })[0]; if (ke) chonP = ke; ve(); doiPhong(); }; });
        $$('[data-bo]', o).forEach(function (b) { b.onclick = function () { delete S.phong[b.dataset.bo]; chonP = b.dataset.bo; ve(); doiPhong(); }; });
      }
      ve();
    }

    /* ===== Công cụ ===== */
    return function (g) {
      var SO = soLuu('huyen-khong'), mo, bao = [], S = { mau: true, ten: '', van: 9, toa: 0, do: null, thay: false, ngay: { d: H.d, m: H.m, y: H.y }, phong: {}, namXem: 0 };
      function tinh() { S.b = P.tinhBan(S.van, S.toa, S.thay); S.nay = P.thoiDiem(S.ngay); S.nien = P.phi(S.nay.nien, true); S.nguyet = P.phi(S.nay.nguyet, true); }
      function doi(x) { Object.assign(S, { ten: '', mau: false, ghi: '' }, x); tinh(); bao.forEach(function (f) { f(); }); }
      function du() { return { van: S.van, toa: S.toa, do: S.do, thay: S.thay, phong: Object.assign({}, S.phong), ghi: S.ghi || '' }; }
      function tuBam() { var m = /#nha=(\d),(\d+),([01])(?:,([\d.]+))?/.exec(location.hash); if (!m) return null; var v = +m[1], t = +m[2], x = m[4] === undefined ? null : +m[4]; return v >= 1 && v <= 9 && t < 24 && (x === null || x < 360) ? { van: v, toa: t, thay: m[3] === '1', do: x, phong: {} } : null; }
      window.addEventListener('hashchange', function () { if (tuBam()) location.reload(); });
      function duong() { return location.href.split('#')[0] + '#nha=' + [S.van, S.toa, S.thay ? 1 : 0].concat(S.do === null ? [] : [Math.round(S.do * 10) / 10]).join(','); }
      tinh();
      ngheGiang(g, function (loai, k, phu) {
        k = loai === 'tu' || loai === 'cuc' ? k : so(k);
        if (loai === 'cung') return docCung(S, k); if (loai === 'sao') return docSao(S, k); if (loai === 'son') return docSon(k); if (loai === 'van') return docVan(S, k);
        if (loai === 'cap') return ['Sao ' + k + ' gặp sao ' + phu, docCap(k, so(phu)), 'thuy-dinh-trong'];
        if (loai === 'nien') return docNien(k);
      });

      /* 1. Nhà của tôi */
      function nha(o) {
        var cu_ = SO.doc(), xoay = !!nho('huyen-khong.xoay'), an = '', goc = tuBam(), sons = SON.map(function (t, i) { return [i, 'Hướng ' + t + ', phía ' + PH[P.cungCua(i)] + ' (' + i * 15 + '°)']; });
        o.innerHTML = '<div class="ml-chao">' + noi(cu_.length ? 'day-tre' : 'dong-vien', cu_.length ? '<p>Bạn lại ghé. Căn nhà hôm trước tôi vẫn ghi trong sổ, bấm tên là mở lại.</p>' : '<p>Nhà bạn quay mặt về đâu, dọn vào năm nào? Cho tôi hai điều ấy là đủ bày bàn.</p><p>Chưa đo được thì xem căn nhà mẫu trước, mặt quay về Nam.</p>') + '</div><div class="ml-so-luu" hidden></div>' +
          '<details class="ml-khai" open><summary>Căn nhà của bạn</summary><form class="mau"><label class="rong">Năm xây xong hoặc dọn vào<input name="nam" type="number" inputmode="numeric" min="1864" max="2043" placeholder="Ví dụ 2015"></label><fieldset class="rong hk-huong8"><legend>Mặt nhà nhìn về phía nào</legend><div>' + nhan([4, 9, 2, 3, 5, 7, 8, 1, 6], function (c) { return c === 5 ? '<span>' + canh('nha-ngoi', 60, 42) + '</span>' : '<button type="button" data-h="' + c + '" aria-pressed="false">' + PH[c] + '</button>'; }) + '</div></fieldset><label class="rong">Có số độ la bàn thì ghi vào, sẽ chính xác hơn<input name="do" type="number" inputmode="decimal" min="0" max="360" step="0.5" placeholder="0 là Bắc, 90 là Đông, 180 là Nam"></label>' +
          '<details class="rong ml-kyhon"><summary>Tuỳ chọn cho người đã quen</summary><div class="mau"><label class="rong">Chọn thẳng một trong 24 hướng<select name="son">' + chon(sons, 12) + '</select></label><label class="rong">Vận lập bàn<select name="van">' + chon([9, 8, 7, 6, 5, 4, 3, 2, 1].map(function (v) { return [v, 'Vận ' + v + ' (' + vanNamTu(v) + ' đến ' + (vanNamTu(v) + 19) + ')']; }), 9) + '</select></label><label class="tich rong"><input type="checkbox" name="thay"> Dùng thế quái (khi hướng kiêm)</label>' + U.oNgay('x', 'Xem sao năm, sao tháng của ngày', H) + '</div></details>' +
          '<div class="hang rong">' + nut + ' chinh" data-lap>Bày bàn cho nhà này</button></div><p class="loi-nhap rong" role="alert" hidden></p></form></details><div class="ml-kq"></div><div class="ml-bai-o"></div><div class="ml-duoi"></div>';
        var f = $('form', o), loi = $('.loi-nhap', f), kq = $('.ml-kq', o), khai = $('.ml-khai', o); $('[data-lap]', f).type = 'submit';
        function to8() { var c = P.cungCua(so(f.son.value)); $$('[data-h]', f).forEach(function (b) { b.setAttribute('aria-pressed', so(b.dataset.h) === c); }); }
        $$('[data-h]', f).forEach(function (b) { b.onclick = function () { for (var i = 0; i < 24; i++) if (P.cungCua(i) === so(b.dataset.h) && P.longCua(i) === 1) f.son.value = i; f.do.value = ''; f.thay.checked = false; to8(); }; });
        f.son.oninput = function () { f.do.value = ''; f.thay.checked = false; to8(); };
        f.do.oninput = function () { var x = parseFloat(f.do.value); if (x >= 0 && x <= 360) { var z = P.doDo(x); f.son.value = z.son; f.thay.checked = z.kiem; to8(); } };
        f.nam.oninput = function () { var y = so(f.nam.value); if (y >= 1864 && y <= 2043) f.van.value = P.vanNam(y); };
        function dien() { f.van.value = S.van; f.son.value = S.b.huong; f.do.value = S.do === null ? '' : S.do; f.thay.checked = S.thay; to8(); }
        f.onsubmit = function (e) {
          e.preventDefault(); loi.hidden = true; var n = U.lay(f, 'x'), x = f.do.value === '' ? null : parseFloat(f.do.value), y = f.nam.value === '' ? null : so(f.nam.value);
          function sai(t) { loi.textContent = t; loi.hidden = false; }
          if (y !== null && !(y >= 1864 && y <= 2043)) return sai('Tôi chỉ có sổ từ năm 1864 đến 2043. Bạn xem lại năm giúp tôi.');
          if (x !== null && !(x >= 0 && x <= 360)) return sai('Số độ la bàn nằm trong khoảng 0 đến 360.');
          if (!n) return sai('Ngày xem không có thật, hoặc nằm ngoài khoảng 1900 đến 2100.');
          doi({ van: so(f.van.value), toa: mod(so(f.son.value) + 12, 24), do: x === null ? null : mod(x, 360), thay: f.thay.checked, ngay: n, phong: S.mau ? {} : S.phong, ghi: !S.mau && so(f.van.value) === S.van && mod(so(f.son.value) + 12, 24) === S.toa ? S.ghi : '' });
          khai.open = false; kq.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
        };
        function moSo() { SO.ve($('.ml-so-luu', o), function (x) { doi(Object.assign({ ngay: { d: H.d, m: H.m, y: H.y } }, x.du, { ten: x.ten, phong: Object.assign({}, x.du.phong) })); dien(); khai.open = false; }, 'Sổ nhà của bạn'); }
        function veBan() {
          var x = S.do === null ? null : P.doDo(S.do), ghi = [];
          if (x && (x.khongVong || x.kiem)) ghi.push('<p>' + loiDo(x) + '</p>');
          if (x && x.khongVong) ghi.push('<p>' + nut + ' gon" data-ke="' + mod((S.b.huong === x.son ? x.ke : x.son) + 12, 24) + '">Xem bàn hướng ' + SON[S.b.huong === x.son ? x.ke : x.son] + '</button></p>');
          if ((x && x.kiem) || S.thay) ghi.push('<p>' + (S.b.son.the || S.b.hg.the ? 'Bàn này đang dùng thế quái. ' : S.thay ? 'Đã chọn thế quái, nhưng ở hướng này sao thay trùng sao gốc nên bàn không đổi. ' : '') + nut + ' gon" data-the>' + (S.thay ? 'Xem bàn thường' : 'Xem bàn thế quái') + '</button></p>');
          kq.innerHTML = '<div class="ml-dau-kq"><p class="ml-ten-kq">' + (S.mau ? '<span class="ml-chip ml-mau">Nhà mẫu</span> ' : '') + '<b>' + (S.ten ? sach(S.ten) : 'Nhà hướng ' + PH[S.b.cungHuong] + ', vận ' + S.van) + '</b> <small>' + tenNha(S) + (S.ten ? ', vận ' + S.van : '') + (S.do === null ? '' : ', ' + so1(S.do) + '°') + (S.thay ? ', thế quái' : '') + '</small></p></div>' + (ghi.length ? '<div class="ghi-chu">' + ghi.join('') + '</div>' : '') +
            banNha(S, { xoay: xoay, an: an }) + '<p class="hk-chu-giai"><span><b class="hk-vuong">' + S.nay.van + '</b> đang vượng</span><span><b class="hk-sinh">' + (S.nay.van % 9 + 1) + '</b> sắp tới</span><span>trái: sơn, phải: hướng, giữa: vận</span></p><div class="hang hk-lop">' + nut + ' gon" data-xoay>' + (xoay ? 'Đặt Nam lên trên' : 'Đặt mặt tiền lên trên') + '</button>' + nhan([['', 'Cả ba lớp'], ['chi-h', 'Chỉ hướng'], ['chi-m', 'Chỉ sơn'], ['chi-n', 'Chỉ năm']], function (z) { return nut + ' gon' + (an === z[0] ? ' chon' : '') + '" data-an="' + z[0] + '" aria-pressed="' + (an === z[0]) + '">' + z[1] + '</button>'; }) + '</div><p class="mo">Bấm vào ô nào, ông Đồ đọc ô ấy.</p>';
          $('[data-xoay]', kq).onclick = function () { xoay = !xoay; nho('huyen-khong.xoay', xoay); veBan(); };
          $$('[data-an]', kq).forEach(function (b) { b.onclick = function () { an = b.dataset.an; veBan(); }; });
          if ($('[data-the]', kq)) $('[data-the]', kq).onclick = function () { doi({ thay: !S.thay, ten: S.ten, mau: S.mau, ghi: S.ghi }); };
          if ($('[data-ke]', kq)) $('[data-ke]', kq).onclick = function () { doi({ toa: so(this.dataset.ke), ten: S.ten, mau: S.mau, ghi: S.ghi }); };
        }
        var bg = null, lan = 0;
        function ve() {
          veBan(); dien(); bg = baiGiang($('.ml-bai-o', o), baiHK(S, mo2, veBan), 'huyen-khong', bg ? bg.o : 0);
          hangNut($('.ml-duoi', o), { so: SO, goiY: S.ten ? S.ten : 'Nhà hướng ' + PH[S.b.cungHuong] + ' ' + SON[S.b.huong], du: du, sau: moSo, tep: function () { return 'tinh-ban-phi-tinh.png'; }, chu: chuNha, anh: anhNha, giay: giayNha, ghi: function (x) { S.ghi = x; }, phep: function () { return 'Huyền Không Phi Tinh theo Thẩm thị, bàn vận ' + S.b.van + ', ' + (S.thay ? 'có dùng thế quái' : 'hạ quái') + (S.do === null ? ', hướng chọn theo sơn' : ', hướng đo ' + S.do + '°') + '; mỗi vận 20 năm, vận 9 từ 2024 đến 2043.'; } });
          var b = d.createElement('button'); b.type = 'button'; b.className = 'nut'; b.textContent = 'Chép đường dẫn căn này'; b.onclick = function () { U.chep(b, duong()); }; $('.ml-cat > .hang', o).appendChild(b); lan++;
        }
        function mo2(k) { mo(k); g.scrollIntoView({ block: 'start' }); }
        bao.push(ve); moSo();
        if (goc) { doi(goc); khai.open = false; } else if (cu_.length) { doi(Object.assign({}, cu_[0].du, { ten: cu_[0].ten, phong: Object.assign({}, cu_[0].du.phong) })); khai.open = false; } else ve();
      }
      function chuNha() { return 'Tinh bàn Huyền Không' + (S.ten ? ' của ' + S.ten : '') + ': vận ' + S.van + ', ' + tenNha(S).toLowerCase().replace(/toạ \S+/, 'toạ ' + SON[S.b.toa]).replace(/hướng \S+$/, 'hướng ' + SON[S.b.huong]) + (S.thay ? ', thế quái' : '') + '\n' + VONG.concat(5).map(function (c) { return PH[c] + ': sơn ' + S.b.M[c] + ', hướng ' + S.b.H[c] + ', vận ' + S.b.V[c]; }).join('\n') + '\n' + S.b.cuc.map(function (k) { return CUC[k][0]; }).join(', ') + '\nLập tại www.lichxua.com'; }
      function giayNha() { return '<h2>Tinh bàn' + (S.ten ? ' của ' + sach(S.ten) : '') + '</h2><p>Vận ' + S.van + ', ' + tenNha(S) + (S.thay ? ', thế quái' : '') + '. Sao năm ' + S.nay.nam + '.</p>' + banNha(S, {}) + '<section class="ml-bai-gon"><h3>Từng phía</h3>' + bang(['Phía', 'Sơn', 'Hướng', 'Cặp sao', 'Đời nay dùng'], VONG.map(function (c) { var q = P.capSao(S.b.M[c], S.b.H[c]); return ['<b>' + PH[c] + '</b>', S.b.M[c] + ' ' + tt(S, S.b.M[c]), S.b.H[c] + ' ' + tt(S, S.b.H[c]), (q.ten ? '<b>' + q.ten + '.</b> ' : '') + q.y, q.dung]; })) + '</section><section class="ml-bai-gon"><h3>Cách cục</h3><ul class="ml-qh">' + nhan(S.b.cuc, function (k) { return '<li>' + moc(CUC[k][1], CUC[k][0]) + '<p>' + CUC[k][2] + '</p></li>'; }) + '</ul></section><section class="ml-bai-gon"><h3>Ba gợi ý</h3>' + goiY(S) + '</section><p>Lập tại www.lichxua.com. Tri thức truyền thống, để tham khảo.</p>'; }
      function anhNha() {
        var v = giayVe(1080, 1440), c = v.x;
        return Promise.all([choChu(), anhCu('chi-duong')]).then(function (k) {
          v.chu('Tinh bàn nhà', 90, 140, 66, '#b3261a'); v.chu((S.ten ? S.ten + ', vận ' : 'Vận ') + S.van + ', toạ ' + SON[S.b.toa] + ' hướng ' + SON[S.b.huong], 92, 196, 32, '#403d37', 'left', 560, 600, '"Be Vietnam Pro"'); if (k[1]) c.drawImage(k[1], 690, 62, 310, 310 / k[1].tl);
          v.chu('NAM', 540, 296, 28, '#1b1a18', 'center');
          P.HIEN.forEach(function (q, i) {
            var X = 120 + (i % 3) * 284, Y = 312 + Math.floor(i / 3) * 266, hg = q === S.b.cungHuong, ta = q === S.b.cungToa; v.khung(X, Y, 272, 254, hg || ta ? 9 : 5, hg ? '#b3261a' : ta ? '#7a4a2a' : '#1b1a18', '#fdfdf9');
            v.chu(PH[q] + (ben(S, q) ? ', ' + ben(S, q) : ''), X + 136, Y + 38, 23, '#403d37', 'center', 250, 600, '"Be Vietnam Pro"');
            [[S.b.M[q], 72], [S.b.H[q], 200]].forEach(function (z) { var t = tt(S, z[0]), m = t === 'vượng' ? '#b3261a' : TT_Y[t][0] > 0 ? '#1f6b52' : ''; if (m) { c.fillStyle = m; c.fillRect(X + z[1] - 40, Y + 58, 80, 86); } v.chu(String(z[0]), X + z[1], Y + 126, 74, m ? '#fdfdf9' : '#1b1a18', 'center'); });
            v.chu(String(S.b.V[q]), X + 136, Y + 206, 50, '#7a4a2a', 'center'); v.chu('năm ' + S.nien[q], X + 136, Y + 238, 21, '#403d37', 'center', 0, 600, '"Be Vietnam Pro"');
          });
          v.chu('BẮC', 540, 1136, 28, '#1b1a18', 'center'); var y = v.doan((S.b.cuc.length ? 'Thế nhà: ' + S.b.cuc.map(function (q) { return CUC[q][0]; }).join(', ') + '. ' : '') + 'Trái là sao sơn, lo phần người. Phải là sao hướng, lo phần làm ăn. Đỏ đang vượng, xanh sắp tới.', 92, 1190, 26, 896, 38);
          v.chu('Nhà sạch, thoáng, sáng: sao nào ở cũng êm.', 92, Math.max(y + 22, 1310), 34, '#1b1a18', 'left', 896); v.chu('www.lichxua.com', 92, 1366, 30, '#b3261a'); return v.c;
        });
      }

      /* 2. La bàn */
      function laBan(o) {
        var x = S.do === null ? S.b.huong * 15 : S.do, lanDo = [], nghe = null;
        o.innerHTML = noi('chi-duong', '<p>Đứng trong nhà, sát mặt tiền, quay mặt ra ngoài. Cầm la bàn ngang ngực, xa xe máy, cửa sắt, tủ lạnh.</p><p>Đo ba chỗ, đừng vội tin số đầu tiên. Tôi vẫn hay nhầm vì đứng gần cái cày.</p>') + '<div class="hk-dia" role="img"></div><p class="hk-so-do"></p><div class="hk-chinh"><button type="button" class="nut" data-d="-1">−1°</button><label class="an-chu"><span>Số độ</span><input type="number" min="0" max="360" step="0.5" inputmode="decimal"></label><button type="button" class="nut" data-d="1">+1°</button></div><label class="an-chu"><span>Kéo để xoay la bàn</span><input type="range" min="0" max="359.5" step="0.5"></label><div class="hk-ket" role="status"></div><div class="hang">' + nut + '" data-may>Dùng la bàn của điện thoại</button>' + nut + '" data-ghi>Ghi lần đo này</button>' + nut + ' chinh" data-dung>Bày bàn theo số này</button></div><p class="mo hk-bao" role="status"></p><div class="hk-lan"></div><p class="mo">La bàn chỉ bắc từ, chênh với bắc thật ở nước ta chừng một hai độ. La bàn điện thoại còn có thể lệch nhiều hơn, nên so với la bàn rời nếu bạn sắp làm việc lớn.</p>';
        var dia = $('.hk-dia', o), sl = $('[type=range]', o), ip = $('[type=number]', o), bao_ = $('.hk-bao', o);
        function thanh(z) { var tl = (z.lech + 7.5) / 15 * 100; return '<div class="hk-thuoc" aria-hidden="true"><i class="kv"></i><i class="k"></i><i class="c"></i><i class="k"></i><i class="kv"></i><b style="left:' + le1(tl) + '%"></b></div><p class="hk-thuoc-chu"><span>ranh</span><span>kiêm</span><span>chính hướng</span><span>kiêm</span><span>ranh</span></p>'; }
        function ve(tu) {
          x = mod(Math.round(x * 2) / 2, 360); var z = P.doDo(x);
          dia.innerHTML = '<svg class="ml-svg" viewBox="-190 -218 380 408" aria-hidden="true">' + vongSon(z.son, -x, false) + '<circle r="82" fill="#f3f3ee" stroke="#1b1a18" stroke-width="4"/>' + nhaTren(0) + '<path d="M-12 -214L12 -214L0 -190Z" fill="#b3261a" stroke="#1b1a18" stroke-width="3"/></svg>'; dia.setAttribute('aria-label', 'La bàn chỉ ' + le(x) + ' độ, sơn ' + SON[z.son]);
          $('.hk-so-do', o).innerHTML = '<b>' + le(x) + '°</b> hướng ' + SON[z.son] + ', phía ' + PH[P.cungCua(z.son)]; if (tu !== sl) sl.value = x; if (tu !== ip) ip.value = x;
          $('.hk-ket', o).innerHTML = thanh(z) + '<p>' + loiDo(z) + '</p>';
        }
        function veLan() {
          var q = $('.hk-lan', o); if (!lanDo.length) { q.innerHTML = ''; return; }
          var sx = 0, cx = 0; lanDo.forEach(function (a) { sx += Math.sin(a * Math.PI / 180); cx += Math.cos(a * Math.PI / 180); }); var tb = mod(Math.atan2(sx, cx) * 180 / Math.PI, 360), lech = Math.max.apply(null, lanDo.map(function (a) { return Math.abs(mod(a - tb + 180, 360) - 180); }));
          q.innerHTML = '<div class="ghi-chu"><p><b>Đã đo ' + lanDo.length + ' lần:</b> ' + lanDo.map(function (a) { return le(a) + '°'; }).join(', ') + '. Trung bình <b>' + so1(tb) + '°</b>.</p><p>' + (lanDo.length < 3 ? 'Đứng sang chỗ khác đo thêm ' + (3 - lanDo.length) + ' lần nữa.' : lech > 4 ? 'Các lần chênh nhau tới ' + so1(lech) + '° so với trung bình. Quanh đó chắc có sắt, bạn đổi chỗ đứng rồi đo lại.' : 'Ba lần khớp nhau, tin được.') + '</p><p class="hang">' + nut + ' gon" data-tb>Lấy số trung bình</button>' + nut + ' gon" data-xoa>Đo lại từ đầu</button></p></div>';
          $('[data-tb]', q).onclick = function () { x = tb; ve(); }; $('[data-xoa]', q).onclick = function () { lanDo = []; veLan(); };
        }
        sl.oninput = function () { ngung(); x = parseFloat(sl.value); ve(sl); }; ip.oninput = function () { var v = parseFloat(ip.value); if (v >= 0 && v <= 360) { ngung(); x = v; ve(ip); } };
        $$('[data-d]', o).forEach(function (b) { b.onclick = function () { ngung(); x += so(b.dataset.d); ve(); }; });
        var keo = null; dia.onpointerdown = function (e) { keo = [e.clientX, x]; }; dia.onpointermove = function (e) { if (!keo || Math.abs(e.clientX - keo[0]) < 4 && !keo[2]) return; if (!keo[2]) { keo[2] = 1; ngung(); try { dia.setPointerCapture(e.pointerId); } catch (l) { /* trỏ đã nhả */ } } x = keo[1] - (e.clientX - keo[0]) * .4; ve(); }; dia.onpointerup = dia.onpointercancel = function () { keo = null; };
        $('[data-ghi]', o).onclick = function () { lanDo.push(x); if (lanDo.length > 5) lanDo.shift(); veLan(); };
        $('[data-dung]', o).onclick = function () { ngung(); var z = P.doDo(x); doi({ toa: mod(z.son + 12, 24), do: x, thay: z.kiem, ten: S.mau ? '' : S.ten }); mo('nha'); $('.ml-kq', g).scrollIntoView({ block: 'start' }); };
        function ngung() { if (!nghe) return; removeEventListener('deviceorientationabsolute', nghe); removeEventListener('deviceorientation', nghe); nghe = null; $('[data-may]', o).textContent = 'Dùng la bàn của điện thoại'; bao_.textContent = 'Đã giữ số ' + le(x) + '°.'; }
        function bat() {
          var co = false; nghe = function (e) { var h = typeof e.webkitCompassHeading === 'number' ? e.webkitCompassHeading : e.absolute && e.alpha !== null ? 360 - e.alpha : null; if (h === null) return; if (o.hidden) return ngung(); co = true; x = h + (screen.orientation && screen.orientation.angle || 0); ve(); };
          addEventListener('ondeviceorientationabsolute' in window ? 'deviceorientationabsolute' : 'deviceorientation', nghe); $('[data-may]', o).textContent = 'Giữ số này'; bao_.textContent = 'Đặt điện thoại nằm phẳng, đầu máy chỉ thẳng ra ngoài. Thấy số đứng yên thì bấm “Giữ số này”.';
          setTimeout(function () { if (nghe && !co) { ngung(); bao_.textContent = 'Máy này không có la bàn, hoặc trình duyệt không cho dùng. Bạn mở trên điện thoại, hoặc gõ số độ từ la bàn rời.'; } }, 2500);
        }
        $('[data-may]', o).onclick = function () { if (nghe) return ngung(); var D = window.DeviceOrientationEvent; if (!D) { bao_.textContent = 'Trình duyệt này không có la bàn. Bạn gõ số độ vào ô ở trên.'; return; } if (D.requestPermission) D.requestPermission().then(function (r) { if (r === 'granted') bat(); else bao_.textContent = 'Bạn chưa cho dùng la bàn. Gõ số độ vào ô ở trên cũng được.'; }).catch(function () { bao_.textContent = 'Máy không mở được la bàn. Bạn gõ số độ vào ô ở trên.'; }); else bat(); };
        bao.push(function () { if (S.do !== null || !o.hidden) return; x = S.b.huong * 15; ve(); }); ve();
      }

      /* 3. Sao năm */
      var NX = null;
      function docNien(c) { var s = NX.o[c], ds = []; if (P.cungCua(NX.thaiTue) === c) ds.push('Thái Tuế ngồi ở ' + SON[NX.thaiTue]); if (P.cungCua(NX.tuePha) === c) ds.push('Tuế Phá ở ' + SON[NX.tuePha]); if (NX.tamSat.some(function (i) { return P.cungCua(i) === c; })) ds.push('có Tam Sát'); return [PH[c] + ' năm ' + S.namXem, '<div class="ml-doi">' + canh(SAO[s].anh, 120, 100) + '<div><p>Sao ' + s + ', ' + SAO[s].ten + ', ghé năm nay: ' + SAO[s].ai + '.</p><p>' + LOI_NAM[s] + '</p>' + (ds.length ? '<p>' + ds.join(', ') + '. Sách dặn đừng động thổ mới ở phía này.</p>' : '') + '</div></div>' + (c === 5 ? '' : '<p>Với căn đang xem, phía này có sơn ' + S.b.M[c] + ', hướng ' + S.b.H[c] + '. ' + P.capSao(S.b.H[c], s).y + '</p>'), 'ngay-tot']; }
      var LOI_NAM = [null, 'Hợp kê bàn học, bàn viết, chỗ tiếp bạn.', 'Giữ khô, thoáng. Người yếu ngủ ở đây thì để ý nghỉ ngơi.', 'Bớt ồn, đọc kỹ giấy tờ, nói nhẹ một chút.', 'Hợp học thi, viết lách, chuyện đi xa.', 'Để yên: hoãn khoan đục, đào móng nếu hoãn được.', 'Hợp phòng làm việc, chuyện chức phận.', 'Khoá cửa cẩn thận, dao kéo cất gọn.', 'Hợp chuyện nhà đất, tích góp, để két.', 'Hợp chuyện vui, cưới hỏi, khai trương. Năng dùng chỗ này.'];
      function saoNam(o) {
        var y = S.nay.nam;
        function ve() {
          S.namXem = y; NX = P.phuongNam(y); var n = P.nienTinh(y), n5 = NX.cung.nguHoang, n2 = NX.cung.nhiHac, vui = NX.o.indexOf(S.nay.van, 1), hoc = NX.cung.tuLuc, pB = Object.keys(S.phong).filter(function (k) { return S.phong[k] === n5 || S.phong[k] === n2; });
          function to(i) { return NX.tamSat.indexOf(i) >= 0 ? ['#b3261a', '#fdfdf9'] : i === NX.thaiTue ? ['#f3b61f', '#1b1a18'] : i === NX.tuePha ? ['#27466b', '#fdfdf9'] : ['#fdfdf9', '#1b1a18']; }
          var hoa_ = ''; [1, 8, 3, 4, 9, 2, 7, 6].forEach(function (c, i) { var a = i * 45 + 180, p = cuc(i % 2 ? 78 : 74, a), s = NX.o[c], hai = PH[c].split(' '); hoa_ += '<g data-g="nien:' + c + '" tabindex="0" role="button" aria-label="' + PH[c] + ', sao ' + s + '"><path d="' + quat(34, 116, a - 22.5, a + 22.5) + '" fill="' + (s === 5 ? '#f3c9c4' : s === 2 ? '#d9dad2' : s === S.nay.van ? '#fbe9bd' : '#fdfdf9') + '" stroke="#1b1a18" stroke-width="3"/><text x="' + p[0] + '" y="' + (p[1] + (hai[1] ? 0 : 5)) + '" class="ml-sv-to">' + s + '</text>' + nhan(hai, function (t, k) { return '<text x="' + p[0] + '" y="' + (p[1] + (hai[1] ? 12 + k * 11 : 22)) + '" class="ml-sv-ti">' + t + '</text>'; }) + '</g>'; });
          var son24 = ''; for (var i = 0; i < 24; i++) { var a = i * 15 + 180, f = to(i), p = cuc(134, a), q = mod(a, 360); son24 += '<g data-g="son:' + i + '"><path d="' + quat(116, 152, a - 7.5, a + 7.5) + '" fill="' + f[0] + '" stroke="#1b1a18" stroke-width="2.4"/><text x="' + p[0] + '" y="' + p[1] + '" dy=".36em" class="ml-sv-dam hk-c15" fill="' + f[1] + '" transform="rotate(' + (q > 90 && q < 270 ? q + 180 : q) + ' ' + p + ')">' + SON[i] + '</text></g>'; }
          o.innerHTML = noi('ngay-tot', '<p>Năm <b>' + y + '</b>, ' + XN.canChiNam(y) + ', sao ' + n + ' ngồi giữa. Vui nhất là phía <b>' + (vui === 5 ? 'giữa nhà' : PH[vui]) + '</b>. Phía cần để yên là <b>' + (n5 === 5 ? 'giữa nhà' : PH[n5]) + '</b>.</p>' + (pB.length ? '<p>Nhà bạn có ' + pB.map(function (k) { return PHONG[k][0].toLowerCase() + ' ở ' + PH[S.phong[k]]; }).join(', ') + '. Năm nay giữ chỗ ấy sạch, thoáng, hoãn khoan đục nếu được.</p>' : '')) +
            '<div class="lui hk-lui">' + nut + '" data-y="-1" aria-label="Năm trước">‹</button><label class="an-chu"><span>Năm</span><input type="number" min="1864" max="2200" value="' + y + '" inputmode="numeric"></label>' + nut + '" data-y="0">Năm nay</button>' + nut + '" data-y="1" aria-label="Năm sau">›</button></div>' +
            '<svg class="ml-svg ml-rong" viewBox="-160 -176 320 340" role="group" aria-label="Sao năm ' + y + ' theo tám phía, Nam ở trên">' + son24 + hoa_ + '<g data-g="nien:5" tabindex="0" role="button" aria-label="Giữa, sao ' + n + '"><circle r="33" fill="#1b1a18"/><text y="9" class="ml-sv-to" fill="#f3b61f">' + n + '</text></g><text y="-160" class="ml-sv-nho">Nam ở trên</text></svg>' +
            '<ul class="hk-giai-nam"><li><i style="background:#f3c9c4"></i>Ngũ Hoàng, sao 5: để yên</li><li><i style="background:#d9dad2"></i>Nhị Hắc, sao 2: giữ thoáng</li><li><i style="background:#fbe9bd"></i>Sao ' + S.nay.van + ' đang vụ: năng dùng</li><li><i style="background:#b3261a"></i>Tam Sát</li><li><i style="background:#f3b61f"></i>Thái Tuế, ' + SON[NX.thaiTue] + '</li><li><i style="background:#27466b"></i>Tuế Phá, ' + SON[NX.tuePha] + (NX.tamSat.indexOf(NX.tuePha) < 0 ? '' : ' (năm nay trùng Tam Sát)') + '</li></ul>' +
            '<h3>Bạn định làm gì trong năm ' + y + '?</h3><ul class="ml-qh"><li><b>Đào móng, đập sửa.</b> Tránh mở đầu ở ' + PH[n5] + ', quanh ' + nhan(NX.tamSat.concat(NX.tamSat.indexOf(NX.tuePha) < 0 ? [NX.tuePha] : []), function (i, k, a) { return (k ? (k === a.length - 1 ? ' và ' : ', ') : '') + SON[i]; }) + '. Không hoãn được thì khởi công ở phía khác trước, rồi mới làm sang.</li><li><b>Học thi.</b> Thử kê bàn về phía ' + PH[hoc] + ' hoặc ' + PH[NX.cung.nhatBach] + '. Kê xong nhớ ngồi vào học.</li><li><b>Mở hàng, cưới hỏi.</b> Phía ' + PH[vui] + ' đang vui, thắp thêm đèn ở đó.</li><li><b>Nhà có người yếu.</b> Phía ' + PH[n2] + ' giữ khô và thoáng. Mệt thì đi khám, đừng đợi sao đổi chỗ.</li></ul>' +
            '<h3>Mười hai tháng</h3><p>Đỏ là chỗ Ngũ Hoàng ghé trong tháng. Tháng tính từ ngày tiết.</p><div class="hk-thang">' + nhan([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], function (m) { var a = P.phi(P.nguyetTinh(y, m), true), c = a.indexOf(5, 1), nay = y === S.nay.nam && m === S.nay.thang; return '<div class="' + (nay ? 'nay' : '') + '"><b>Tháng ' + XN.CHI[mod(m + 2, 12)] + '</b><small>từ ' + XN.bt.TIET[m] + '</small>' + banNho(a, to5) + '<small>' + (c === n5 ? 'trùng Ngũ Hoàng năm ở ' + (c === 5 ? 'giữa' : PH[c]) : 'sao 5 ở ' + (c === 5 ? 'giữa' : PH[c])) + '</small></div>'; }) + '</div>' +
            '<details class="ml-sau"><summary>Mười hai năm liền, tra nhanh</summary>' + bang(['Năm', 'Sao giữa', 'Ngũ Hoàng', 'Nhị Hắc', 'Tam Sát', 'Thái Tuế'], [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function (k) { var z = P.phuongNam(y + k), r = ['<b>' + (y + k) + '</b> <small>' + XN.canChiNam(y + k) + '</small>', P.nienTinh(y + k), z.cung.nguHoang === 5 ? 'Giữa' : PH[z.cung.nguHoang], z.cung.nhiHac === 5 ? 'Giữa' : PH[z.cung.nhiHac], PH[P.cungCua(z.tamSat[1])], SON[z.thaiTue]]; if (!k) r.lop = 'noi'; return r; })) + '</details>';
          $$('[data-y]', o).forEach(function (b) { b.onclick = function () { var k = so(b.dataset.y); y = k ? Math.max(1864, Math.min(2200, y + k)) : S.nay.nam; ve(); }; }); $('.hk-lui input', o).onchange = function () { var v = so(this.value); if (v >= 1864 && v <= 2200) { y = v; ve(); } };
        }
        bao.push(ve); ve();
      }

      /* 4. Sổ tra */
      function soTraHK(o) {
        var ds9 = [1, 2, 3, 4, 5, 6, 7, 8, 9];
        soTra(o, [
          ['Chín sao', '<div class="hk-chin">' + nhan(ds9, function (s) { var x = SAO[s]; return '<button type="button" data-g="sao:' + s + '" data-tim="' + x.ten + ' ' + x.co + ' ' + P.SAO_HANH[s] + '">' + vienSao(s) + canh(x.anh, 70, 58) + '<b>' + x.ten + '</b><small>' + x.ai + '</small></button>'; }) + '</div>' + '<div class="hk-bang-sao">' + bang(['Sao', 'Tên cổ', 'Hành', 'Đang vụ', 'Qua vụ'], ds9.map(function (s) { return ['<b>' + s + ' ' + SAO[s].ten + '</b>', SAO[s].co, P.SAO_HANH[s], SAO[s].y, SAO[s].suy]; })) + '</div>'],
          ['Hai sao gặp nhau', '<p>Hàng là sao thứ nhất, cột là sao thứ hai. Bấm một ô để nghe.</p><div class="hk-81"><i></i>' + nhan(ds9, function (s) { return '<i>' + s + '</i>'; }) + nhan(ds9, function (a) { return '<i>' + a + '</i>' + nhan(ds9, function (b) { var c = P.capSao(a, b); return '<button type="button" data-g="cap:' + a + ':' + b + '" class="' + (c.haDo ? 'hd' : c.hopThap ? 'ht' : '') + '" aria-label="Sao ' + a + ' gặp sao ' + b + '">' + a + b + '</button>'; }); }) + '</div><p class="mo">Vàng là đôi số Hà Đồ, xanh là đôi cộng thành 10.</p>' + bang(['Cặp', 'Tên', 'Ý trong sách', 'Đời nay dùng'], ds9.reduce(function (t, a) { for (var b = a; b <= 9; b++) { var c = P.capSao(a, b); t.push(['<b>' + a + ' và ' + b + '</b>', c.ten, c.y, c.dung]); } return t; }, []))],
          ['24 hướng của một vận', '<form class="mau hk-loc"><label>Vận<select name="v">' + chon([9, 8, 7, 6, 5, 4, 3, 2, 1].map(function (v) { return [v, 'Vận ' + v]; }), 9) + '</select></label><label>Lọc theo thế<select name="c">' + chon([['', 'Tất cả']].concat(Object.keys(CUC).map(function (k) { return [k, CUC[k][0]]; })), '') + '</select></label><label class="tich rong"><input type="checkbox" name="t"> Dùng thế quái</label></form><div class="hk-24"></div>', function (s) {
            var f = $('form', s), z = $('.hk-24', s); f.onsubmit = function (e) { e.preventDefault(); };
            function ve() { var a = P.tatCa(so(f.v.value), f.t.checked).filter(function (b) { return !f.c.value || b.cuc.indexOf(f.c.value) >= 0; }); z.innerHTML = a.length ? '<p>' + a.length + ' hướng.</p>' + bang(['Hướng', 'Toạ', 'Thế', ''], a.map(function (b) { return ['<b>' + SON[b.huong] + '</b> <small>' + PH[b.cungHuong] + ', ' + b.huong * 15 + '°</small>', SON[b.toa], b.cuc.map(function (k) { return CUC[k][0]; }).join(', ') || 'không vào thế nào', nut + ' gon" data-b="' + b.toa + '">Bày bàn</button>']; })) : '<p>Vận này không có hướng nào vào thế ấy.</p>'; $$('[data-b]', z).forEach(function (b) { b.onclick = function () { doi({ van: so(f.v.value), toa: so(b.dataset.b), do: null, thay: f.t.checked, phong: {} }); mo('nha'); $('.ml-kq', g).scrollIntoView({ block: 'start' }); }; }); }
            f.v.oninput = f.c.oninput = f.t.onchange = ve; ve();
          }],
          ['24 sơn', bang(['Sơn', 'Độ', 'Phía', 'Nguyên long', 'Bay', 'Sao thế'], SON.map(function (t, i) { return ['<b>' + t + '</b>', le(mod(i * 15 - 7.5, 360)) + '° đến ' + le(i * 15 + 7.5) + '°', PH[P.cungCua(i)], P.LONG[P.longCua(i)], P.DUONG[i] ? 'xuôi' : 'ngược', P.THE[i]]; }))],
          ['Chín vận', bang(['Vận', 'Từ', 'Đến', 'Sao chủ', 'Hành'], ds9.map(function (v) { var r = ['<b>' + v + '</b>', 'Lập Xuân ' + vanNamTu(v), 'trước Lập Xuân ' + (vanNamTu(v) + 20), SAO[v].ten, P.SAO_HANH[v]]; if (v === S.nay.van) r.lop = 'noi'; return r; }))],
          ['Thế nhà hay gặp', '<ul class="ml-qh">' + nhan(Object.keys(CUC), function (k) { return '<li data-tim="' + CUC[k][0] + '">' + moc(CUC[k][1], CUC[k][0]) + '<p>' + CUC[k][2] + '</p></li>'; }) + '</ul>'],
          ['Chữ trong nghề, nói cho dễ hiểu', '<ul class="ml-y">' + nhan([['Toạ, hướng', 'lưng nhà và mặt nhà.'], ['Vận', 'một vụ hai mươi năm.'], ['Sơn tinh', 'sao lo phần người, ở bên trái mỗi ô.'], ['Hướng tinh', 'sao lo phần làm ăn, ở bên phải.'], ['Nguyên long', 'thứ tự ba vạch trong một phía: Địa, Thiên, Nhân.'], ['Chính hướng', 'số đo nằm gọn giữa vạch, lệch không quá 4,5 độ.'], ['Kiêm hướng', 'số đo ngả sang vạch bên.'], ['Thế quái', 'cách thay sao vào giữa khi nhà kiêm hướng. Nhiều phái dùng khác nhau.'], ['Không vong', 'số đo nằm sát ranh, dễ nhầm bàn.'], ['Thành môn', 'cửa phụ sách cho là mượn được khí tốt.'], ['Nhập tù', 'sao đang vụ lại rơi vào giữa nhà.'], ['Ngũ Hoàng', 'sao 5, dặn để yên khi ngoài vụ.'], ['Thái Tuế', 'phía trùng với chi của năm.'], ['Tuế Phá', 'phía đối diện Thái Tuế.'], ['Tam Sát', 'ba vạch chính của phía xung với bộ tam hợp của năm.']], function (x) { return '<li data-tim="' + x[0] + '"><b>' + x[0] + ':</b> ' + x[1] + '</li>'; }) + '</ul>']
        ], '<p>Người đã quen thì vào thẳng đây. Gõ một chữ, tôi lật đúng trang cho.</p>');
      }

      /* 5. Ông đố */
      function doHK(o) {
        var tens = SAO.slice(1).map(function (x) { return x.ten; }), phia = [1, 2, 3, 4, 6, 7, 8, 9].map(function (c) { return PH[c]; }), coTen = []; for (var a = 1; a <= 9; a++) for (var b = a; b <= 9; b++) if (P.capSao(a, b).ten && P.capSao(a, b).ten !== 'Hợp thập') coTen.push([a, b]);
        function sinh() {
          var k = Math.floor(Math.random() * 9), s = 1 + Math.floor(Math.random() * 9), i = Math.floor(Math.random() * 24), c = lay1(VONG);
          if (k === 0) return cau('Sao ' + s + ' tên là gì?', SAO[s].ten, tens, 'Sao ' + s + ' là ' + SAO[s].ten + ', màu ' + SAO[s].mau[0] + ', ' + SAO[s].ai + '.');
          if (k === 1) return cau('Trên lưng rùa, số ' + c + ' ở phía nào?', PH[c], phia, 'Đội chín, đi một; trái ba, phải bảy; hai bốn làm vai; sáu tám làm chân.');
          if (k === 2) return cau('Sao ' + s + ', ' + SAO[s].ten + ', thuộc hành nào?', P.SAO_HANH[s], HANH, SAO[s].ten + ' thuộc ' + P.SAO_HANH[s] + '.');
          if (k === 3) { var y = 1964 + Math.floor(Math.random() * 78); return cau('Nhà xây xong năm ' + y + ' thuộc vận mấy?', 'Vận ' + P.vanNam(y), ds('Vận '), 'Vận ' + P.vanNam(y) + ' chạy từ ' + vanNamTu(P.vanNam(y)) + ' đến ' + (vanNamTu(P.vanNam(y)) + 19) + '.'); }
          if (k === 4) return cau('La bàn chỉ ' + i * 15 + '°, đó là sơn nào?', SON[i], SON, i * 15 + '° là tâm sơn ' + SON[i] + ', phía ' + PH[P.cungCua(i)] + '.');
          if (k === 5) return cau('Nhà hướng ' + SON[i] + ' thì toạ gì?', SON[mod(i + 12, 24)], SON.filter(function (x, j) { return j !== i; }), 'Toạ đối với hướng, cách nhau 180 độ.');
          if (k === 6) { var q = lay1(coTen); return cau('Sao ' + q[0] + ' gặp sao ' + q[1] + ', sách gọi là gì?', P.capSao(q[0], q[1]).ten, coTen.map(function (z) { return P.capSao(z[0], z[1]).ten; }), P.capSao(q[0], q[1]).y); }
          if (k === 7) { var n = H.y - 3 + Math.floor(Math.random() * 10), h = P.phuongNam(n).cung.nguHoang; return cau('Năm ' + n + ', sao ' + P.nienTinh(n) + ' vào giữa. Ngũ Hoàng ở đâu?', h === 5 ? 'Giữa nhà' : PH[h], phia.concat('Giữa nhà'), 'Đưa ' + P.nienTinh(n) + ' vào giữa rồi bay xuôi, số 5 đậu ở ' + (h === 5 ? 'giữa' : PH[h]) + '.'); }
          return cau('Trong vận ' + S.nay.van + ', sao ' + s + ' đang thế nào?', tt(S, s), Object.keys(TT_Y), 'Sao ' + s + ' lúc này là ' + tt(S, s) + ': ' + TT_Y[tt(S, s)][1] + '.');
        }
        function ds(t) { return [1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (n) { return t + n; }); }
        ongDo(o, 'huyen-khong', sinh, '<p>Học xong chín ô thì ra đây chơi. Sai không ai phạt, tôi cất roi lâu rồi.</p>');
      }

      mo = nganKeo(g, [['nha', 'Nhà của tôi', nha, 'nha-ngoi'], ['la-ban', 'La bàn', laBan, 'la-ban'], ['sao-nam', 'Sao năm', saoNam, 'to-lich'], ['so-tra', 'Sổ tra', soTraHK, 'but-nghien'], ['do', 'Ông đố', doHK, 'hoc-tro']]);
    };
  })();
})();
