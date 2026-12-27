/* ===== Dành cho người trong nghề: phần tính của Lá số tử vi (XN.tv) và Lập quẻ Lục Hào, Mai Hoa (XN.kd).
   Ghép sau menh-ly-tinh.js. Can 0 = Giáp, chi 0 = Tý. Kiểm: node --test test/chuyen-gia.test.mjs ===== */

/* ---------- Tử vi đẩu số ----------
   Chỗ nào các sách chép khác nhau thì để thành tuỳ chọn trong o.phai (xem XN.tv.PHAI), không tự quyết thay người dùng. */
XN.tv = (function (X) {
  function mod(a, n) { return ((a % n) + n) % n; }
  function na(t) { return X.menhNam(1984 + t); } // nạp âm: {ten, hanh}
  function m12(a) { return mod(a, 12); }
  var CUNG = ['Mệnh', 'Phụ Mẫu', 'Phúc Đức', 'Điền Trạch', 'Quan Lộc', 'Nô Bộc', 'Thiên Di', 'Tật Ách', 'Tài Bạch', 'Tử Tức', 'Phu Thê', 'Huynh Đệ'];
  var CUC = { Thủy: 2, Mộc: 3, Kim: 4, Thổ: 5, Hỏa: 6 }, TEN_CUC = { 2: 'Thủy nhị cục', 3: 'Mộc tam cục', 4: 'Kim tứ cục', 5: 'Thổ ngũ cục', 6: 'Hỏa lục cục' };
  var CHINH = ['Tử Vi', 'Thiên Cơ', 'Thái Dương', 'Vũ Khúc', 'Thiên Đồng', 'Liêm Trinh', 'Thiên Phủ', 'Thái Âm', 'Tham Lang', 'Cự Môn', 'Thiên Tướng', 'Thiên Lương', 'Thất Sát', 'Phá Quân'];
  // Miếu, vượng, đắc, bình, hãm: chuỗi 12 chữ từ Tý tới Hợi, theo bảng hay dùng trong Nam phái.
  var SANG = {
    'Tử Vi': 'BDMBVMMDMBVB', 'Liêm Trinh': 'VDVHMHVDVHMH', 'Thiên Đồng': 'VHMDHDHHMHHD', 'Vũ Khúc': 'VMVDMHVMVDMH', 'Thái Dương': 'HDVVVMMDHHHH', 'Thiên Cơ': 'DDHMMVDDVMMH',
    'Thiên Phủ': 'MBMBVDMDMBVD', 'Thái Âm': 'VDHHHHHDVMMM', 'Tham Lang': 'HMDHVHHMDHVH', 'Cự Môn': 'VHVMHHVHDMHD', 'Thiên Tướng': 'VDMHVDVDMHVD', 'Thiên Lương': 'VDVVMHMDVHMH', 'Thất Sát': 'MDMHHVMDMHHV', 'Phá Quân': 'MVHHDHMVHHDH',
    'Đà La': 'HDHHDHHDHHDH', 'Kình Dương': 'HDHHDHHDHHDH', 'Linh Tinh': 'HHDDDDDHHHHH', 'Hỏa Tinh': 'HHDDDDDHHHHH', 'Văn Xương': 'HDHDHDHDHHDD', 'Văn Khúc': 'HDHDHDHDHHDD', 'Địa Không': 'HHDHHDHHDHHD', 'Địa Kiếp': 'HHDHHDHHDHHD',
    'Hóa Kỵ': '.D..D..D..D.', 'Đại Hao': '..DD....DD..', 'Tiểu Hao': '..DD....DD..', 'Thiên Khốc': 'DD.D..DD.D..', 'Thiên Hư': 'DD.D..DD.D..', 'Thiên Mã': '..D..D......', 'Thiên Hình': '..DD....DD..', 'Thiên Riêu': '..DD.....DD.'
  };
  var TEN_SANG = { M: 'miếu', V: 'vượng', D: 'đắc', B: 'bình', H: 'hãm' };
  var HOA = ['Hóa Lộc', 'Hóa Quyền', 'Hóa Khoa', 'Hóa Kỵ'];
  var TU_HOA = [
    ['Liêm Trinh', 'Phá Quân', 'Vũ Khúc', 'Thái Dương'], ['Thiên Cơ', 'Thiên Lương', 'Tử Vi', 'Thái Âm'], ['Thiên Đồng', 'Thiên Cơ', 'Văn Xương', 'Liêm Trinh'], ['Thái Âm', 'Thiên Đồng', 'Thiên Cơ', 'Cự Môn'], ['Tham Lang', 'Thái Âm', 'Hữu Bật', 'Thiên Cơ'],
    ['Vũ Khúc', 'Tham Lang', 'Thiên Lương', 'Văn Khúc'], null, ['Cự Môn', 'Thái Dương', 'Văn Khúc', 'Văn Xương'], null, ['Phá Quân', 'Cự Môn', 'Thái Âm', 'Tham Lang']];
  var CANH = { dongAm: ['Thái Dương', 'Vũ Khúc', 'Thiên Đồng', 'Thái Âm'], amDong: ['Thái Dương', 'Vũ Khúc', 'Thái Âm', 'Thiên Đồng'], phuDong: ['Thái Dương', 'Vũ Khúc', 'Thiên Phủ', 'Thiên Đồng'] };
  var NHAM = { phu: ['Thiên Lương', 'Tử Vi', 'Thiên Phủ', 'Vũ Khúc'], ta: ['Thiên Lương', 'Tử Vi', 'Tả Phù', 'Vũ Khúc'] };
  // Mỗi mục: [nhãn, {giá trị: lời}, giá trị theo Nam phái, giá trị theo Toàn Thư]
  var PHAI = {
    hoaCanh: ['Tứ hóa tuổi Canh', { dongAm: 'Nhật Vũ Đồng Âm', amDong: 'Nhật Vũ Âm Đồng', phuDong: 'Nhật Vũ Phủ Đồng' }, 'dongAm', 'amDong'],
    hoaNham: ['Tứ hóa tuổi Nhâm', { phu: 'Lương Tử Phủ Vũ', ta: 'Lương Tử Tả Vũ' }, 'phu', 'ta'],
    khoiCanh: ['Khôi Việt tuổi Canh', { ngoDan: 'Khôi ở Ngọ, Việt ở Dần', suuMui: 'Khôi ở Sửu, Việt ở Mùi' }, 'ngoDan', 'suuMui'],
    hoaLinh: ['Chiều đếm Hỏa, Linh', { gioiTinh: 'Thuận nghịch theo âm dương nam nữ', thuan: 'Cả hai đếm thuận' }, 'gioiTinh', 'thuan'],
    hoaDau: ['Hỏa, Linh tuổi Tỵ Dậu Sửu', { maoTuat: 'Hỏa khởi Mão, Linh khởi Tuất', tuatMao: 'Hỏa khởi Tuất, Linh khởi Mão' }, 'maoTuat', 'maoTuat'],
    quyTru: ['Thiên Quý, Thiên Trù', { nam: 'Thiên Quý đếm nghịch, Trù tuổi Quý ở Tuất', toanThu: 'Thiên Quý đếm thuận, Trù tuổi Quý ở Hợi' }, 'nam', 'toanThu'],
    nhuan: ['Sinh tháng nhuận', { nua: 'Nửa đầu tính tháng này, từ ngày 16 tính tháng sau', nay: 'Tính như tháng chính' }, 'nua', 'nua'],
    tyDem: ['Sinh từ 23 giờ', { moi: 'Tính sang ngày hôm sau', cu: 'Giữ ngày cũ' }, 'moi', 'moi']
  };
  function phaiMau(k) { var r = {}; Object.keys(PHAI).forEach(function (x) { r[x] = PHAI[x][k === 'toanThu' ? 3 : 2]; }); return r; }

  function canCua(canNam, chi) { return mod(canNam * 2 + 2 + m12(chi - 2), 10); } // ngũ hổ độn: can của cung theo can năm
  function viTuVi(ngay, cuc) { var du = mod(-ngay, cuc), q = (ngay + du) / cuc; return m12(2 + q - 1 + (du % 2 ? -du : du)); }
  function tamHop(chi) { return mod(chi, 4); } // 0 Thân Tý Thìn, 1 Tỵ Dậu Sửu, 2 Dần Ngọ Tuất, 3 Hợi Mão Mùi
  var LOC = [2, 3, 5, 6, 5, 6, 8, 9, 11, 0], MA = [2, 11, 8, 5];
  function hoaCua(can, p) { return can === 6 ? CANH[p.hoaCanh] || CANH.dongAm : can === 8 ? NHAM[p.hoaNham] || NHAM.phu : TU_HOA[can]; }
  function khoi(can, p) { return can === 6 ? (p.khoiCanh === 'suuMui' ? 1 : 6) : [1, 0, 11, 11, 1, 0, 0, 6, 3, 3][can]; }
  function viet(can, p) { return can === 6 ? (p.khoiCanh === 'suuMui' ? 7 : 2) : [7, 8, 9, 9, 7, 8, 0, 2, 5, 5][can]; }

  // o = {d, m, y (dương lịch), h (0..23), nu, phai}. Trả lá số đủ 12 cung, mảng cung đánh theo chi (0 = Tý).
  function laSo(o) {
    var p = Object.assign(phaiMau('nam'), o.phai || {}), j = X.jd(o.d, o.m, o.y), sangMai = o.h >= 23 && p.tyDem === 'moi';
    if (sangMai) j++;
    var dl = X.tuJd(j), al = X.sangAm(dl.d, dl.m, dl.y), gio = Math.floor((o.h + 1) / 2) % 12;
    var th = al.m + (al.nhuan && p.nhuan === 'nua' && al.d > 15 ? 1 : 0); if (th > 12) th = 1;
    var can = mod(al.y - 4, 10), chi = m12(al.y - 4), duong = can % 2 === 0, thuan = duong !== !!o.nu, k = thuan ? 1 : -1;
    var menh = m12(2 + th - 1 - gio), than = m12(2 + th - 1 + gio), canMenh = canCua(can, menh);
    var nap = na(X.bt.tru(canMenh, menh)), cuc = CUC[nap.hanh], sao = {};
    var C = []; for (var i = 0; i < 12; i++) C.push({ chi: i, can: canCua(can, i), ten: CUNG[m12(i - menh)], than: i === than, chinh: [], tot: [], xau: [], phu: [], vong: '' });
    // l: 0 chính tinh, 1 cát tinh, 2 hung tinh, 3 trung tính
    function an(ten, vt, l, h) { vt = m12(vt); sao[ten] = vt; var s = { ten: ten, hanh: h, sang: SANG[ten] ? SANG[ten][vt].replace('.', '') : '' }; C[vt][['chinh', 'tot', 'xau', 'phu'][l]].push(s); return vt; }
    var tv = viTuVi(al.d, cuc), tp = m12(4 - tv);
    [['Tử Vi', 0, 3], ['Thiên Cơ', -1, 1], ['Thái Dương', -3, 2], ['Vũ Khúc', -4, 4], ['Thiên Đồng', -5, 0], ['Liêm Trinh', -8, 2]].forEach(function (x) { an(x[0], tv + x[1], 0, x[2]); });
    [['Thiên Phủ', 0, 3], ['Thái Âm', 1, 0], ['Tham Lang', 2, 0], ['Cự Môn', 3, 0], ['Thiên Tướng', 4, 0], ['Thiên Lương', 5, 1], ['Thất Sát', 6, 4], ['Phá Quân', 10, 0]].forEach(function (x) { an(x[0], tp + x[1], 0, x[2]); });
    // Hành sao: 0 Thủy, 1 Mộc, 2 Hỏa, 3 Thổ, 4 Kim
    var loc = LOC[can], th4 = tamHop(chi), ma = MA[th4];
    an('Lộc Tồn', loc, 1, 3); an('Kình Dương', loc + 1, 2, 4); an('Đà La', loc - 1, 2, 4);
    [['Bác Sĩ', 1, 0], ['Lực Sĩ', 1, 2], ['Thanh Long', 1, 0], ['Tiểu Hao', 2, 2], ['Tướng Quân', 1, 1], ['Tấu Thư', 1, 4], ['Phi Liêm', 2, 2], ['Hỷ Thần', 1, 2], ['Bệnh Phù', 2, 3], ['Đại Hao', 2, 2], ['Phục Binh', 2, 2], ['Quan Phủ', 2, 2]].forEach(function (x, i) { an(x[0], loc + k * i, x[1], x[2]); });
    [['Thái Tuế', 2, 2], ['Thiếu Dương', 1, 2], ['Tang Môn', 2, 1], ['Thiếu Âm', 1, 0], ['Quan Phù', 2, 2], ['Tử Phù', 2, 4], ['Tuế Phá', 2, 2], ['Long Đức', 1, 0], ['Bạch Hổ', 2, 4], ['Phúc Đức', 1, 3], ['Điếu Khách', 2, 2], ['Trực Phù', 2, 4]].forEach(function (x, i) { an(x[0], chi + i, x[1], x[2]); });
    var ts = { 2: 8, 5: 8, 3: 11, 4: 5, 6: 2 }[cuc];
    ['Tràng Sinh', 'Mộc Dục', 'Quan Đới', 'Lâm Quan', 'Đế Vượng', 'Suy', 'Bệnh', 'Tử', 'Mộ', 'Tuyệt', 'Thai', 'Dưỡng'].forEach(function (t, i) { C[m12(ts + k * i)].vong = t; });
    var ta = an('Tả Phù', 4 + th - 1, 1, 3), huu = an('Hữu Bật', 10 - th + 1, 1, 3), xuong = an('Văn Xương', 10 - gio, 1, 4), khuc = an('Văn Khúc', 4 + gio, 1, 0);
    an('Thiên Khôi', khoi(can, p), 1, 2); an('Thiên Việt', viet(can, p), 1, 2);
    an('Địa Không', 11 - gio, 2, 2); an('Địa Kiếp', 11 + gio, 2, 2);
    var HL = [[2, 10], p.hoaDau === 'tuatMao' ? [10, 3] : [3, 10], [1, 3], [9, 10]][th4], kh = p.hoaLinh === 'thuan' ? [1, 1] : [k, -k];
    an('Hỏa Tinh', HL[0] + kh[0] * gio, 2, 2); an('Linh Tinh', HL[1] + kh[1] * gio, 2, 2);
    an('Long Trì', 4 + chi, 1, 0); an('Phượng Các', 10 - chi, 1, 3); an('Giải Thần', 10 - chi, 1, 1);
    an('Tam Thai', ta + al.d - 1, 1, 1); an('Bát Tọa', huu - al.d + 1, 1, 0); an('Ân Quang', xuong + al.d - 2, 1, 1); an('Thiên Quý', p.quyTru === 'toanThu' ? khuc + al.d - 2 : khuc - al.d + 2, 1, 3);
    an('Thiên Khốc', 6 - chi, 2, 0); an('Thiên Hư', 6 + chi, 2, 0); an('Thiên Đức', 9 + chi, 1, 2); an('Nguyệt Đức', 5 + chi, 1, 2); an('Thiên Không', chi + 1, 2, 2);
    an('Thiên Tài', menh + chi, 1, 3); an('Thiên Thọ', than + chi, 1, 3); an('Hồng Loan', 3 - chi, 1, 0); an('Thiên Hỷ', 9 - chi, 1, 0);
    an('Thiên Quan', [7, 4, 5, 2, 3, 9, 11, 9, 10, 6][can], 1, 2); an('Thiên Phúc', [9, 8, 0, 11, 3, 2, 6, 5, 6, 5][can], 1, 2);
    an('Thiên Hình', 9 + th - 1, 2, 2); an('Thiên Riêu', 1 + th - 1, 2, 0); an('Thiên Y', 1 + th - 1, 1, 0);
    var co = [2, 2, 5, 5, 5, 8, 8, 8, 11, 11, 11, 2][chi]; an('Cô Thần', co, 2, 3); an('Quả Tú', co - 4, 2, 3);
    an('Văn Tinh', loc + 3, 1, 2); an('Đường Phù', loc + 5, 1, 1); an('Quốc Ấn', loc + 8, 1, 3); an('Thai Phụ', khuc + 2, 1, 4); an('Phong Cáo', khuc - 2, 1, 3);
    an('Thiên Giải', 8 + 2 * (th - 1), 1, 2); an('Địa Giải', ta + 3, 1, 3); an('Thiên La', 4, 2, 3); an('Địa Võng', 10, 2, 3);
    an('Thiên Thương', menh + 5, 2, 3); an('Thiên Sứ', menh + 7, 2, 0);
    an('Thiên Mã', ma, 1, 2); an('Hoa Cái', ma + 2, 1, 4); an('Kiếp Sát', ma + 3, 2, 2); an('Đào Hoa', ma + 7, 1, 1); an('Phá Toái', [5, 1, 9][chi % 3], 2, 2);
    an('Đẩu Quân', chi - th + 1 + gio, 3, 2); an('Lưu Hà', [9, 10, 7, 4, 5, 6, 8, 3, 11, 2][can], 2, 0); an('Thiên Trù', [5, 6, 0, 5, 6, 8, 2, 6, 9, p.quyTru === 'toanThu' ? 11 : 10][can], 1, 3);
    var hoa = hoaCua(can, p); HOA.forEach(function (t, i) { an(t, sao[hoa[i]], i < 3 ? 1 : 2, [1, 0, 0, 0][i]); });
    // Ghi hóa vào chính sao được hóa để in cạnh tên
    C.forEach(function (c) { ['chinh', 'tot'].forEach(function (n) { c[n].forEach(function (s) { var x = hoa.indexOf(s.ten); if (x >= 0) s.hoa = x; }); }); });
    var tuan = X.bt.khongVong(X.bt.tru(can, chi)), tr = [8, 6, 4, 2, 0][can % 5], triet = [tr, tr + 1];
    C.forEach(function (c) { c.tuan = tuan.indexOf(c.chi) >= 0; c.triet = triet.indexOf(c.chi) >= 0; c.han = cuc + 10 * m12(k * (c.chi - menh)); });
    // Tiểu hạn: tuổi mụ 1 khởi ở mộ khố của tam hợp năm sinh, nam thuận nữ nghịch
    var khoiTieu = [10, 7, 4, 1][th4];
    var hb = na(X.bt.tru(can, chi)), SINH = { Thủy: 'Mộc', Mộc: 'Hỏa', Hỏa: 'Thổ', Thổ: 'Kim', Kim: 'Thủy' }, KHAC = { Thủy: 'Hỏa', Hỏa: 'Kim', Kim: 'Mộc', Mộc: 'Thổ', Thổ: 'Thủy' }, a = hb.hanh, b = nap.hanh;
    return {
      o: o, phai: p, duong: dl, sangMai: sangMai, am: al, thang: th, gio: gio, can: can, chi: chi, nu: !!o.nu, amDuong: (duong ? 'Dương' : 'Âm') + (o.nu ? ' nữ' : ' nam'), thuan: thuan, menh: menh, than: than, cuc: cuc, tenCuc: TEN_CUC[cuc], hanhCuc: nap.hanh, napAm: hb,
      menhCuc: a === b ? 'Mệnh và cục cùng hành ' + a : SINH[a] === b ? 'Mệnh ' + a + ' sinh cục ' + b : SINH[b] === a ? 'Cục ' + b + ' sinh mệnh ' + a : KHAC[a] === b ? 'Mệnh ' + a + ' khắc cục ' + b : 'Cục ' + b + ' khắc mệnh ' + a,
      thuanLy: (menh % 2 === 0) === duong, cung: C, sao: sao, hoa: hoa, tuan: tuan, triet: triet, khoiTieu: khoiTieu,
      menhChu: ['Tham Lang', 'Cự Môn', 'Lộc Tồn', 'Văn Khúc', 'Liêm Trinh', 'Vũ Khúc', 'Phá Quân', 'Vũ Khúc', 'Liêm Trinh', 'Văn Khúc', 'Lộc Tồn', 'Cự Môn'][menh],
      thanChu: ['Hỏa Tinh', 'Thiên Tướng', 'Thiên Lương', 'Thiên Đồng', 'Văn Xương', 'Thiên Cơ'][chi % 6]
    };
  }

  // Vận của một năm âm lịch: đại hạn, lưu niên đại hạn, tiểu hạn, các sao lưu, mười hai tháng.
  function luuNien(L, nam) {
    var tuoi = nam - L.am.y + 1, can = mod(nam - 4, 10), chi = m12(nam - 4), k = L.thuan ? 1 : -1, dh = null;
    L.cung.forEach(function (c) { if (tuoi >= c.han && tuoi < c.han + 10) dh = c.chi; });
    var ln = null, n = dh === null ? 0 : tuoi - L.cung[dh].han;
    if (dh !== null) ln = n === 0 ? dh : n === 1 ? dh + 6 : n === 2 ? dh + 6 - k : dh + 6 + k * (n - 3);
    var tieu = m12(L.khoiTieu + (L.nu ? -1 : 1) * (tuoi - 1)), loc = LOC[can], hoa = hoaCua(can, L.phai), sao = {
      'Thái Tuế': chi, 'Tang Môn': m12(chi + 2), 'Bạch Hổ': m12(chi + 8), 'Thiên Khốc': m12(6 - chi), 'Thiên Hư': m12(6 + chi), 'Lộc Tồn': loc, 'Kình Dương': m12(loc + 1), 'Đà La': m12(loc - 1), 'Thiên Mã': MA[tamHop(chi)]
    };
    var hl = {}; HOA.forEach(function (t, i) { hl[t] = L.sao[hoa[i]]; });
    // Nguyệt hạn: từ cung tiểu hạn đếm nghịch tới tháng sinh, rồi thuận tới giờ sinh, là tháng Giêng
    var gieng = m12(tieu - (L.thang - 1) + L.gio), thang = []; for (var i = 0; i < 12; i++) thang.push(m12(gieng + i));
    return { nam: nam, tuoi: tuoi, can: can, chi: chi, daiHan: dh, luuDaiHan: ln === null ? null : m12(ln), tieuHan: tieu, sao: sao, hoa: hoa, hoaLuu: hl, thang: thang, hoaDaiHan: dh === null ? null : hoaCua(L.cung[dh].can, L.phai) };
  }
  function tamPhuong(c) { return [m12(c + 4), m12(c + 6), m12(c + 8)]; } // tam hợp và xung chiếu

  // Cách cục thường gọi tên, chỉ nêu cách có thật trên lá số.
  function cachCuc(L) {
    var S = L.sao, M = L.menh, bo = [M].concat(tamPhuong(M)), r = [];
    function hoi(ds) { return ds.every(function (t) { return bo.indexOf(S[t]) >= 0; }); }
    function o(ds, c) { return ds.every(function (t) { return S[t] === c; }); }
    var ct = L.cung[M].chinh;
    if (!ct.length) r.push(['Mệnh vô chính diệu', 'Cung Mệnh không có chính tinh nào, thường mượn các sao ở cung Thiên Di bên kia để xét.']);
    if (hoi(['Tử Vi', 'Thiên Phủ', 'Vũ Khúc', 'Thiên Tướng'])) r.push(['Tử Phủ Vũ Tướng', 'Bốn sao Tử Vi, Thiên Phủ, Vũ Khúc, Thiên Tướng cùng hội về Mệnh.']);
    if (hoi(['Thất Sát', 'Phá Quân', 'Tham Lang'])) r.push(['Sát Phá Tham', 'Ba sao Thất Sát, Phá Quân, Tham Lang hội về Mệnh, ưa động hơn ưa tĩnh.']);
    if (hoi(['Thiên Cơ', 'Thái Âm', 'Thiên Đồng', 'Thiên Lương'])) r.push(['Cơ Nguyệt Đồng Lương', 'Bốn sao Thiên Cơ, Thái Âm, Thiên Đồng, Thiên Lương hội về Mệnh, xưa hay gắn với việc sổ sách, giấy tờ.']);
    if (S['Cự Môn'] === S['Thái Dương'] && bo.indexOf(S['Cự Môn']) >= 0) r.push(['Cự Nhật đồng cung', 'Cự Môn đứng chung một cung với Thái Dương và chiếu về Mệnh.']);
    if (S['Thái Dương'] === S['Thái Âm'] && bo.indexOf(S['Thái Dương']) >= 0) r.push(['Nhật Nguyệt đồng cung', 'Mặt trời và mặt trăng cùng đứng một cung ở Sửu hoặc Mùi.']);
    if ('MV'.indexOf(SANG['Thái Dương'][S['Thái Dương']]) >= 0 && 'MV'.indexOf(SANG['Thái Âm'][S['Thái Âm']]) >= 0) r.push(['Nhật Nguyệt tịnh minh', 'Thái Dương và Thái Âm đều đứng ở chỗ sáng.']);
    if (hoi(['Hóa Lộc', 'Hóa Quyền', 'Hóa Khoa'])) r.push(['Tam hóa liên châu', 'Hóa Lộc, Hóa Quyền, Hóa Khoa cùng hội về Mệnh.']);
    if (hoi(['Lộc Tồn', 'Thiên Mã'])) r.push(['Lộc Mã giao trì', 'Lộc Tồn và Thiên Mã cùng hội về Mệnh.']);
    if (hoi(['Văn Xương', 'Văn Khúc'])) r.push(['Xương Khúc hội Mệnh', 'Văn Xương và Văn Khúc cùng hội, xưa coi là có duyên với chữ nghĩa.']);
    if (hoi(['Tả Phù', 'Hữu Bật'])) r.push(['Tả Hữu hội Mệnh', 'Tả Phù và Hữu Bật cùng hội, hay có người đỡ tay.']);
    if (hoi(['Thiên Khôi', 'Thiên Việt'])) r.push(['Khôi Việt hội Mệnh', 'Thiên Khôi và Thiên Việt cùng hội.']);
    if (o(['Địa Không', 'Địa Kiếp'], M) || (bo.indexOf(S['Địa Không']) >= 0 && bo.indexOf(S['Địa Kiếp']) >= 0)) r.push(['Không Kiếp chiếu Mệnh', 'Địa Không và Địa Kiếp cùng hội về Mệnh, sách khuyên tính kỹ trước khi làm lớn.']);
    if (L.cung[M].tuan) r.push(['Mệnh có Tuần', 'Cung Mệnh nằm trong Tuần Không.']); if (L.cung[M].triet) r.push(['Mệnh có Triệt', 'Cung Mệnh nằm trong Triệt Lộ.']);
    if (L.menh === L.than) r.push(['Mệnh Thân đồng cung', 'Sinh giờ Tý hoặc giờ Ngọ nên Thân đóng ngay tại Mệnh.']);
    return r;
  }
  return { CUNG: CUNG, CHINH: CHINH, HOA: HOA, SANG: SANG, TEN_SANG: TEN_SANG, PHAI: PHAI, phaiMau: phaiMau, laSo: laSo, luuNien: luuNien, tamPhuong: tamPhuong, cachCuc: cachCuc, HANH: ['Thủy', 'Mộc', 'Hỏa', 'Thổ', 'Kim'] };
})(XN);

/* ---------- Kinh Dịch: 64 quẻ, nạp giáp Lục Hào, Mai Hoa Dịch Số ----------
   Quẻ là mảng 6 hào từ dưới lên, 1 = dương. Quẻ đơn đánh số theo Tiên Thiên: 1 Càn, 2 Đoài, 3 Ly, 4 Chấn, 5 Tốn, 6 Khảm, 7 Cấn, 8 Khôn. */
XN.kd = (function (X) {
  function mod(a, n) { return ((a % n) + n) % n; }
  var DON = [null, ['Càn', 'Thiên', 'trời', 'Kim', [1, 1, 1], '☰'], ['Đoài', 'Trạch', 'đầm', 'Kim', [1, 1, 0], '☱'], ['Ly', 'Hỏa', 'lửa', 'Hỏa', [1, 0, 1], '☲'], ['Chấn', 'Lôi', 'sấm', 'Mộc', [1, 0, 0], '☳'], ['Tốn', 'Phong', 'gió', 'Mộc', [0, 1, 1], '☴'], ['Khảm', 'Thủy', 'nước', 'Thủy', [0, 1, 0], '☵'], ['Cấn', 'Sơn', 'núi', 'Thổ', [0, 0, 1], '☶'], ['Khôn', 'Địa', 'đất', 'Thổ', [0, 0, 0], '☷']];
  var SO_CUA = {}; for (var i = 1; i < 9; i++) SO_CUA[DON[i][4].join('')] = i;
  // Hàng = thượng quái, cột = hạ quái, theo số Tiên Thiên. Số là thứ tự Văn Vương.
  var VAN = [null, [1, 10, 13, 25, 44, 6, 33, 12], [43, 58, 49, 17, 28, 47, 31, 45], [14, 38, 30, 21, 50, 64, 56, 35], [34, 54, 55, 51, 32, 40, 62, 16], [9, 61, 37, 42, 57, 59, 53, 20], [5, 60, 63, 3, 48, 29, 39, 8], [26, 41, 22, 27, 18, 4, 52, 23], [11, 19, 36, 24, 46, 7, 15, 2]];
  var TEN = 'Càn Khôn Truân Mông Nhu Tụng Sư Tỷ Tiểu_Súc Lý Thái Bĩ Đồng_Nhân Đại_Hữu Khiêm Dự Tùy Cổ Lâm Quan Phệ_Hạp Bí Bác Phục Vô_Vọng Đại_Súc Di Đại_Quá Khảm Ly Hàm Hằng Độn Đại_Tráng Tấn Minh_Di Gia_Nhân Khuê Kiển Giải Tổn Ích Quải Cấu Tụy Thăng Khốn Tỉnh Cách Đỉnh Chấn Cấn Tiệm Quy_Muội Phong Lữ Tốn Đoài Hoán Tiết Trung_Phu Tiểu_Quá Ký_Tế Vị_Tế'.split(' ').map(function (t) { return t.replace('_', ' '); });
  var HANH = ['Mộc', 'Hỏa', 'Thổ', 'Kim', 'Thủy'], H_CHI = [4, 2, 0, 0, 2, 1, 1, 2, 3, 3, 2, 4]; // 0 Mộc 1 Hỏa 2 Thổ 3 Kim 4 Thủy
  // Nạp giáp: can nội, can ngoại, chi khởi nội, chi khởi ngoại, chiều
  var NAP = [null, [0, 8, 0, 6, 1], [3, 3, 5, 11, -1], [5, 5, 3, 9, -1], [6, 6, 0, 6, 1], [7, 7, 1, 7, -1], [4, 4, 2, 8, 1], [2, 2, 4, 10, 1], [1, 9, 7, 1, -1]];
  var THAN = ['Huynh Đệ', 'Tử Tôn', 'Thê Tài', 'Quan Quỷ', 'Phụ Mẫu']; // theo (hành hào − hành cung) mod 5
  var THU = ['Thanh Long', 'Chu Tước', 'Câu Trần', 'Đằng Xà', 'Bạch Hổ', 'Huyền Vũ'];
  var DOI = ['Bát thuần', 'Nhất thế', 'Nhị thế', 'Tam thế', 'Tứ thế', 'Ngũ thế', 'Du hồn', 'Quy hồn'], VI_THE = [6, 1, 2, 3, 4, 5, 4, 3];

  function haoCua(t, h) { return DON[h][4].concat(DON[t][4]); }
  function soQue(H) { return { t: SO_CUA[H.slice(3).join('')], h: SO_CUA[H.slice(0, 3).join('')] }; }
  function ten(H) { var q = soQue(H), v = VAN[q.t][q.h - 1], a = DON[q.t], b = DON[q.h]; return { so: v, ten: TEN[v - 1], du: q.t === q.h ? 'Thuần ' + a[0] : a[1] + ' ' + b[1] + ' ' + TEN[v - 1], t: q.t, h: q.h }; }
  function dao(H, ds) { return H.map(function (x, i) { return ds.indexOf(i) >= 0 ? 1 - x : x; }); }
  var CUNG_CUA = {};
  for (var c = 1; c < 9; c++) (function (c) {
    var G = haoCua(c, c), ds = [G]; for (var i = 0; i < 5; i++) ds.push(dao(ds[i], [i]));
    ds.push(dao(ds[5], [3])); ds.push(DON[c][4].concat(ds[6].slice(3)));
    ds.forEach(function (H, d) { CUNG_CUA[H.join('')] = { cung: c, doi: d }; });
  })(c);
  function nap(H) { var q = soQue(H), a = NAP[q.h], b = NAP[q.t]; return H.map(function (_, i) { var n = i < 3 ? a : b, k = i % 3; return { can: i < 3 ? n[0] : n[1], chi: mod((i < 3 ? n[2] : n[3]) + n[4] * 2 * k, 12) }; }); }
  function hanhDon(s) { return HANH.indexOf(DON[s][3]); }
  // Vượng suy của một hành theo tháng: 0 vượng, 1 tướng, 2 hưu, 3 tù, 4 tử
  var MUA = ['Vượng', 'Tướng', 'Hưu', 'Tù', 'Tử'];
  function vuong(h, chiThang) { var m = H_CHI[chiThang], d = mod(h - m, 5); return [0, 1, 4, 3, 2][d]; }
  function hop(a, b) { return mod(a + b, 12) === 1; } function xung(a, b) { return mod(a - b, 12) === 6; }
  var MO = [7, 10, 10, 1, 4], TUYET = [8, 11, 11, 2, 5]; // mộ và tuyệt của Mộc Hỏa Thổ Kim Thủy (Thổ theo Hỏa)
  var DUNG = [['Tiền bạc, buôn bán', 2], ['Công việc, thi cử, chức vụ', 3], ['Nhà cửa, giấy tờ, xe cộ, cha mẹ', 4], ['Con cái, thuốc thang, giải lo', 1], ['Anh em, bạn bè, người chung vốn', 0], ['Nam hỏi vợ, người yêu', 2], ['Nữ hỏi chồng, người yêu', 3], ['Hỏi cho chính mình', 'the'], ['Việc của người kia', 'ung']];

  // H = 6 hào, dong = chỉ số hào động, luc = {thang: trụ tháng 0..59, ngay: trụ ngày 0..59}
  function lucHao(H, dong, luc) {
    var id = CUNG_CUA[H.join('')], hc = hanhDon(id.cung), np = nap(H), B = dong.length ? dao(H, dong) : null, nb = B ? nap(B) : null, the = VI_THE[id.doi] - 1, ung = (the + 3) % 6;
    var kv = X.bt.khongVong(luc.ngay), cn = luc.ngay % 10, dn = luc.ngay % 12, th = luc.thang % 12, dau = [0, 0, 1, 1, 2, 3, 4, 4, 5, 5][cn];
    var hao = np.map(function (n, i) {
      var h = H_CHI[n.chi], r = { i: i, duong: !!H[i], can: n.can, chi: n.chi, hanh: h, than: mod(h - hc, 5), thu: (dau + i) % 6, the: i === the, ung: i === ung, dong: dong.indexOf(i) >= 0, khong: kv.indexOf(n.chi) >= 0, mua: vuong(h, th), dau: [] };
      if (n.chi === th) r.dau.push('lâm nguyệt kiến'); if (n.chi === dn) r.dau.push('lâm nhật thần');
      if (xung(n.chi, th)) r.dau.push('nguyệt phá'); if (hop(n.chi, th)) r.dau.push('hợp với tháng'); if (hop(n.chi, dn)) r.dau.push('hợp với ngày');
      if (xung(n.chi, dn)) r.dau.push(r.dong ? 'ngày xung' : r.mua < 2 || n.chi === th ? 'ám động' : 'nhật phá');
      if (MO[h] === dn) r.dau.push('mộ ở ngày');
      if (r.dong) { var b = nb[i], hb = H_CHI[b.chi]; r.bien = { duong: !!B[i], can: b.can, chi: b.chi, hanh: hb, than: mod(hb - hc, 5), khong: kv.indexOf(b.chi) >= 0, dau: [] };
        var d = r.bien.dau; if (b.chi === n.chi) d.push('phục ngâm'); else if (hb === h) d.push(tien(n.chi, b.chi) ? 'hóa tiến' : 'hóa thoái'); if (mod(h - hb, 5) === 1) d.push('hồi đầu sinh'); if (mod(h - hb, 5) === 2) d.push('hồi đầu khắc');
        if (xung(n.chi, b.chi)) d.push('phản ngâm'); if (hop(n.chi, b.chi)) d.push('hóa hợp'); if (MO[h] === b.chi) d.push('hóa mộ'); if (TUYET[h] === b.chi) d.push('hóa tuyệt'); if (xung(b.chi, th)) d.push('hóa phá'); }
      return r;
    });
    // Phục thần: lục thân nào vắng trong quẻ thì lấy ở quẻ thuần của cung
    var co = hao.map(function (x) { return x.than; }), goc = nap(haoCua(id.cung, id.cung)); goc.forEach(function (n, i) { var t = mod(H_CHI[n.chi] - hc, 5); if (co.indexOf(t) < 0) hao[i].phuc = { can: n.can, chi: n.chi, hanh: H_CHI[n.chi], than: t, khong: kv.indexOf(n.chi) >= 0 }; });
    var tenH = ten(H), lx = [0, 1, 2].map(function (i) { return [np[i].chi, np[i + 3].chi]; });
    return { que: tenH, H: H, bien: B ? ten(B) : null, B: B, cung: id.cung, tenCung: DON[id.cung][0], hanhCung: hc, doi: DOI[id.doi], the: the, ung: ung, hao: hao, khong: kv, luc: luc,
      quaiThan: mod((H[the] ? 0 : 6) + the, 12), lucXung: lx.every(function (x) { return xung(x[0], x[1]); }), lucHop: lx.every(function (x) { return hop(x[0], x[1]); }) };
  }
  function tien(a, b) { return H_CHI[a] === 2 ? mod(b - a, 12) === 3 : mod(b - a, 12) === 1; }
  // Dụng thần và bốn thần đi kèm
  function dungThan(L, k) {
    var t = typeof k === 'string' ? L.hao[L[k]].than : k, g = function (n) { return { than: mod(t + n, 5), hao: L.hao.filter(function (x) { return x.than === mod(t + n, 5); }).map(function (x) { return x.i; }), phuc: L.hao.filter(function (x) { return x.phuc && x.phuc.than === mod(t + n, 5); }).map(function (x) { return x.i; }) }; };
    var d = g(0); if (typeof k === 'string') d = { than: t, hao: [L[k]], phuc: [] };
    return { dung: d, nguyen: g(-1), ky: g(-2), cuu: g(-3) }; // nguyên sinh dụng, kỵ khắc dụng, cừu sinh kỵ
  }
  // Gieo ba đồng xu: 6 lão âm (động), 7 thiếu dương, 8 thiếu âm, 9 lão dương (động)
  function tuXu(ds) { return { H: ds.map(function (x) { return x % 2; }), dong: ds.map(function (x, i) { return x === 6 || x === 9 ? i : -1; }).filter(function (i) { return i >= 0; }) }; }
  function du(n, k) { return mod(n - 1, k) + 1; }

  // Mai Hoa: t, h = số Tiên Thiên của thượng quái và hạ quái, dong = 1..6
  function maiHoa(t, h, dong, chiThang) {
    var H = haoCua(t, h), B = dao(H, [dong - 1]), Ho = [H[1], H[2], H[3], H[2], H[3], H[4]], q = ten(H), qh = ten(Ho), qb = ten(B), duoi = dong <= 3;
    var the = duoi ? t : h, dung = duoi ? h : t, ht = hanhDon(the);
    function qh5(s) { var d = mod(hanhDon(s) - ht, 5); return [['Tỷ hòa', 'cùng hành với thể', 1], ['Thể sinh', 'thể bị hao sức', -1], ['Thể khắc', 'thể thắng nhưng phải bỏ công', 0.5], ['Khắc thể', 'thể bị chèn ép', -2], ['Sinh thể', 'thể được giúp', 2]][d]; }
    return { H: H, Ho: Ho, B: B, chu: q, ho: qh, bien: qb, dong: dong, the: the, dung: dung, theDuoi: !duoi, bienDung: duoi ? qb.h : qb.t, quanHe: qh5(dung), hoTren: qh5(qh.t), hoDuoi: qh5(qh.h), quanHeBien: qh5(duoi ? qb.h : qb.t), mua: chiThang === undefined ? null : MUA[vuong(ht, chiThang)] };
  }
  function theoGio(al, gio) { var c = mod(al.y - 4, 12) + 1, g = gio + 1, a = c + al.m + al.d, b = a + g; return { t: du(a, 8), h: du(b, 8), dong: du(b, 6), giai: ['năm ' + c + ' + tháng ' + al.m + ' + ngày ' + al.d + ' = ' + a, a + ' chia 8 dư ' + a % 8, a + ' + giờ ' + g + ' = ' + b, b + ' chia 8 dư ' + b % 8, b + ' chia 6 dư ' + b % 6] }; }
  function theoSo(ds, gio) { var a = ds[0], b = ds[1], g = gio + 1, s = ds[2] === undefined ? a + b + g : ds[2]; return { t: du(a, 8), h: du(b, 8), dong: du(s, 6) }; }
  return { DON: DON, TEN: TEN, HANH: HANH, H_CHI: H_CHI, THAN: THAN, THU: THU, DOI: DOI, MUA: MUA, DUNG: DUNG, haoCua: haoCua, ten: ten, dao: dao, nap: nap, lucHao: lucHao, dungThan: dungThan, tuXu: tuXu, maiHoa: maiHoa, theoGio: theoGio, theoSo: theoSo, cungCua: function (H) { return CUNG_CUA[H.join('')]; }, vuong: vuong };
})(XN);
