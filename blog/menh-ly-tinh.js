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
