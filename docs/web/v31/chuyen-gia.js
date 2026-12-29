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
/* ===== Sổ tra cho Tử Vi, Lục Hào, Mai Hoa, lập cực. Lời tự viết, giọng ông Đồ. dung.mjs ghép vào chuyen-gia.js. ===== */
XN.cg = {
  /* Mười hai cung: xem việc gì */
  CUNG_Y: {
    'Mệnh': 'Tính người, cái nếp có sẵn. Đọc lá số bắt đầu từ đây.', 'Phụ Mẫu': 'Cha mẹ, thầy, người trên. Cũng xem giấy tờ, học hành.', 'Phúc Đức': 'Nếp nhà, ông bà, chỗ dựa tinh thần. Các cụ coi trọng cung này ngang Mệnh.',
    'Điền Trạch': 'Nhà cửa, đất cát, nơi ăn chốn ở.', 'Quan Lộc': 'Nghề nghiệp, việc học, cách làm việc.', 'Nô Bộc': 'Bạn bè, đồng nghiệp, người giúp việc.', 'Thiên Di': 'Khi ra khỏi nhà: đi lại, giao thiệp, người ngoài nhìn mình.',
    'Tật Ách': 'Chỗ cần giữ gìn trong người. Có bệnh thì đi khám, lá số không thay được bác sĩ.', 'Tài Bạch': 'Cách kiếm và cách giữ tiền.', 'Tử Tức': 'Con cái, học trò, thứ mình gây dựng.', 'Phu Thê': 'Bạn đời, cách mình sống với người ta.', 'Huynh Đệ': 'Anh chị em, bạn thân như ruột thịt.'
  },
  /* Mười bốn chính tinh: ví như, mặt sáng, chỗ cần để ý */
  SAO_Y: {
    'Tử Vi': ['ông vua ngồi giữa triều', 'Đĩnh đạc, biết lo việc chung, có uy.', 'Quen được nghe theo. Cần người thật lòng can ngăn.'],
    'Thiên Cơ': ['người quân sư', 'Nhanh trí, khéo tính, thích học cái mới.', 'Nghĩ nhiều hơn làm, hay đổi ý.'],
    'Thái Dương': ['mặt trời', 'Rộng rãi, thẳng, thích giúp người.', 'Lo cho thiên hạ quên cả mình. Sáng hay tối còn tuỳ cung đứng.'],
    'Vũ Khúc': ['ông thủ kho', 'Quyết đoán, chắc tay với tiền bạc.', 'Lời nói khô, dễ làm người nhà buồn.'],
    'Thiên Đồng': ['đứa trẻ hiền', 'Ôn hoà, biết hưởng cái vui nhỏ.', 'Ngại việc khó, dễ chiều mình.'],
    'Liêm Trinh': ['vị quan giữ phép', 'Có nguyên tắc, cũng nhiều tình cảm.', 'Lúc nóng lúc lạnh, tự ái cao.'],
    'Thiên Phủ': ['kho thóc đầy', 'Vững, biết giữ, đáng tin.', 'Cẩn thận quá thì lỡ dịp.'],
    'Thái Âm': ['mặt trăng', 'Dịu, tinh tế, giỏi vun vén.', 'Để bụng, hay buồn một mình. Sáng hay tối còn tuỳ cung đứng.'],
    'Tham Lang': ['người lắm tài', 'Khéo giao thiệp, ham hiểu biết, nhiều nghề.', 'Muốn nhiều thứ một lúc.'],
    'Cự Môn': ['cái cửa lớn', 'Giỏi lý lẽ, hay hỏi cho ra nhẽ.', 'Lời nói dễ sinh chuyện, nên chọn lúc mà nói.'],
    'Thiên Tướng': ['người giữ ấn', 'Công bằng, chu đáo, biết phò tá.', 'Cả nể, hay đứng giữa mà khó xử.'],
    'Thiên Lương': ['cụ già làm thầy', 'Hiền, thích che chở, có kinh nghiệm.', 'Hay răn dạy, người trẻ nghe hơi mệt.'],
    'Thất Sát': ['viên tướng xông trận', 'Gan, tự lập, việc khó không lùi.', 'Đi nhanh quá, ngoảnh lại không thấy ai theo.'],
    'Phá Quân': ['người phá cũ xây mới', 'Dám đổi, dám bắt đầu lại.', 'Phá thì nhanh, xây cần kiên nhẫn.']
  },
  /* Phụ tinh hay gặp */
  PHU_Y: {
    'Tả Phù': 'Người giúp đứng bên tay trái, giúp ra mặt.', 'Hữu Bật': 'Người giúp đứng bên tay phải, giúp kín.', 'Văn Xương': 'Chữ nghĩa, thi cử, lời văn gãy gọn.', 'Văn Khúc': 'Tài hoa, ăn nói, âm nhạc.', 'Thiên Khôi': 'Quý nhân ban ngày, người trên nâng đỡ.', 'Thiên Việt': 'Quý nhân ban đêm, giúp mà không khoe.',
    'Lộc Tồn': 'Của để dành. Có mà giữ chặt.', 'Kình Dương': 'Mũi dao nhọn: quyết liệt, dễ va chạm.', 'Đà La': 'Sợi dây vướng: chậm, lằng nhằng, phải gỡ dần.', 'Hỏa Tinh': 'Lửa bùng: nóng, nhanh, đột ngột.', 'Linh Tinh': 'Lửa âm ỉ: nóng ngầm, dai.', 'Địa Không': 'Khoảng trống: ý tưởng nhiều, giữ của khó.', 'Địa Kiếp': 'Hao hụt bất ngờ, nên có phần dự phòng.',
    'Hóa Lộc': 'Thêm phần trôi chảy, có lộc.', 'Hóa Quyền': 'Thêm quyền, thêm trách nhiệm.', 'Hóa Khoa': 'Thêm tiếng thơm, thêm chữ nghĩa.', 'Hóa Kỵ': 'Chỗ vướng, chỗ mình bận tâm nhất. Để ý kỹ thì đỡ.',
    'Thiên Mã': 'Con ngựa: đi lại, thay đổi chỗ.', 'Đào Hoa': 'Duyên dáng, được nhiều người mến.', 'Hồng Loan': 'Tin vui, chuyện cưới hỏi.', 'Thiên Hỷ': 'Niềm vui trong nhà.', 'Cô Thần': 'Thích một mình.', 'Quả Tú': 'Lặng lẽ, ít chia sẻ.', 'Long Trì': 'Ao rồng: thanh nhã.', 'Phượng Các': 'Gác phượng: trang trọng, ưa đẹp.', 'Thiên Hình': 'Khuôn phép, luật lệ, dao kéo.', 'Thiên Riêu': 'Mơ mộng, đa cảm.', 'Thiên Y': 'Thuốc thang, nghề chăm sóc.',
    'Thái Tuế': 'Lời ăn tiếng nói, chuyện phải trái.', 'Tang Môn': 'Việc buồn, lo nghĩ. Tên nghe nặng, ý chính là nhắc giữ gìn.', 'Bạch Hổ': 'Cứng cỏi, gan, dễ gắt.', 'Thiên Khốc': 'Hay tủi, hay thương.', 'Thiên Hư': 'Lo trước những chuyện chưa tới.', 'Đại Hao': 'Tiêu lớn.', 'Tiểu Hao': 'Tiêu vặt.', 'Ân Quang': 'Ơn trên, được người nhớ tới.', 'Thiên Quý': 'Lòng quý mến, tình nghĩa.', 'Tam Thai': 'Bậc thềm: có trên có dưới.', 'Bát Tọa': 'Chỗ ngồi vững.', 'Quốc Ấn': 'Con dấu: giấy tờ, chức phận.', 'Đường Phù': 'Nhà cao cửa rộng.', 'Hoa Cái': 'Cái lọng: chỉn chu, thích nghệ thuật.', 'Giải Thần': 'Gỡ rối.', 'Thiên Giải': 'Gỡ rối, từ trên xuống.', 'Địa Giải': 'Gỡ rối, từ quanh mình.', 'Thiên Đức': 'Đức trời, che bớt điều khó.', 'Nguyệt Đức': 'Đức trăng, che bớt điều khó.', 'Long Đức': 'Nếp lành, che bớt điều khó.', 'Phúc Đức': 'Nếp lành, che bớt điều khó.'
  },
  TRANG_Y: { 'Trường Sinh': 'mới sinh', 'Mộc Dục': 'tắm gội', 'Quan Đới': 'đội mũ', 'Lâm Quan': 'ra làm việc', 'Đế Vượng': 'mạnh nhất', 'Suy': 'chậm lại', 'Bệnh': 'mệt', 'Tử': 'lặng', 'Mộ': 'cất kho', 'Tuyệt': 'dứt cũ', 'Thai': 'tượng hình', 'Dưỡng': 'nuôi dưỡng' },
  /* 64 quẻ theo số thứ tự Văn Vương: một câu ý chính, một câu nên làm */
  QUE_Y: ['',
    'Trời đi không nghỉ. Sức đang mạnh, bền chí thì tới.|Làm đều mỗi ngày, đừng khoe sức.', 'Đất rộng chở được mọi vật. Thuận theo, nhẫn nại thì nên.|Đi sau, nghe nhiều, giữ lòng hiền.', 'Mầm non đội đất, mới bắt đầu nên khó.|Gỡ từng việc, tìm người giúp, chưa vội đi xa.', 'Suối trong dưới núi, còn mờ mịt như trẻ học chữ.|Chỗ nào không biết thì hỏi, hỏi một lần cho thật lòng.',
    'Mây đã lên mà mưa chưa xuống. Phải chờ.|Chờ mà vẫn ăn uống, chuẩn bị, đừng sốt ruột.', 'Trời với nước đi ngược nhau, sinh tranh cãi.|Nhường nửa bước, nhờ người công tâm phân giải.', 'Nước chứa trong lòng đất, như quân trong dân.|Việc đông người cần kỷ luật và một người đứng đầu chín chắn.', 'Nước thấm vào đất, gần gũi nhau.|Chọn bạn cho kỹ rồi thật lòng, đừng tới muộn.',
    'Gió thổi trên trời, mây dày chưa mưa. Tích được chút ít.|Làm việc nhỏ cho đẹp, việc lớn để sau.', 'Đi sau đuôi cọp mà cọp không cắn, vì biết giữ lễ.|Bước cẩn thận, lời nói mềm.', 'Trời đất giao hoà, trên dưới thông nhau.|Lúc thuận thì gieo thêm, nhớ rằng bằng rồi cũng có lúc dốc.', 'Trời đất không giao nhau, trên dưới bế tắc.|Thu mình giữ nếp, chờ thông trở lại.',
    'Lửa bốc lên cùng trời, người đồng lòng.|Mở cửa mà bàn, việc chung để ngoài sáng.', 'Lửa trên trời soi khắp, có được nhiều.|Có nhiều thì chia bớt, giữ lòng khiêm.', 'Núi cao mà nằm dưới đất. Khiêm nhường.|Bớt chỗ thừa, bù chỗ thiếu, việc nào cũng trọn.', 'Sấm động trên đất, vui vẻ mà chuẩn bị sẵn.|Vui thì vui, nhớ đặt lịch cho việc chính.',
    'Sấm nằm trong đầm, theo thời mà nghỉ.|Theo người đúng, theo việc phải; tối thì đi ngủ.', 'Gió quẩn dưới núi, đồ để lâu sinh mọt. Đến lúc sửa.|Tìm cho ra gốc hỏng rồi hãy sửa, tính trước ba bước sau ba bước.', 'Đất nhìn xuống đầm, đang tới gần, đang lớn lên.|Tranh thủ lúc thuận, đừng để tới tháng tám mới lo.', 'Gió đi trên đất, đứng cao mà nhìn.|Xem kỹ rồi mới làm; người khác cũng đang nhìn mình.',
    'Sấm chớp cùng tới, cắn cho đứt vật vướng.|Chỗ mắc thì xử cho rõ ràng, đúng phép.', 'Lửa dưới chân núi, vẻ đẹp trang sức.|Làm đẹp vừa phải, cái ruột mới là chính.', 'Núi bám trên đất, lở dần từ chân.|Đừng khởi việc mới, giữ phần gốc còn lại.', 'Sấm về trong đất, một nét dương quay lại.|Bắt đầu lại từ việc nhỏ, cho mình nghỉ đủ.',
    'Sấm đi dưới trời, thật thà không mong cầu.|Làm vì việc phải làm, chớ tính quá.', 'Trời nằm trong núi, chứa được lớn.|Học thêm, tích thêm, rồi hãy qua sông lớn.', 'Núi trên sấm dưới, hình cái miệng: nuôi dưỡng.|Để ý thứ mình ăn và lời mình nói.', 'Đầm ngập cây, cột cái oằn xuống. Quá sức.|Bớt gánh ngay, tìm chỗ chống đỡ.',
    'Nước chảy tới liền liền, hiểm chồng hiểm.|Giữ lòng thật, đi từng bước như nước tìm lối.', 'Lửa bám vào củi mà sáng.|Chọn chỗ dựa cho đúng, nuôi sự sáng suốt bằng nết hiền.', 'Đầm trên núi, hai bên cảm nhau.|Mở lòng mà nghe, chân thành thì người đáp.', 'Sấm gió đi cùng nhau, bền lâu.|Giữ nếp cũ, đổi cách làm chứ đừng đổi hướng.',
    'Núi dưới trời, lui về cho phải lúc.|Lùi sớm thì đẹp, không cần cãi thắng.', 'Sấm trên trời, sức rất mạnh.|Mạnh thì càng phải đúng lễ, đừng húc bừa vào giậu.', 'Mặt trời lên khỏi đất, tiến tới.|Đi tới trong ánh sáng, việc hay để người ta thấy.', 'Mặt trời lặn vào đất, sáng bị che.|Giấu bớt cái giỏi, giữ mình qua đoạn tối.',
    'Gió từ lửa mà ra, việc nhà.|Lời nói có thật, việc làm đều đặn, nhà tự yên.', 'Lửa bốc lên, đầm chảy xuống, trái ý nhau.|Khác nhau vẫn cùng làm được việc nhỏ.', 'Nước trên núi, đường đi hiểm trở.|Dừng lại, quay về xem mình, nhờ người lớn chỉ lối.', 'Sấm mưa tan, trời quang, gỡ được rối.|Xong thì cho qua, tha được thì tha.',
    'Đầm dưới núi, bớt dưới để đắp trên.|Bớt giận, bớt tiêu; hai bát cơm đạm cũng đủ lễ.', 'Gió sấm giúp nhau, thêm vào.|Thấy hay thì theo, thấy lỗi thì sửa ngay.', 'Đầm dâng lên trời, đến lúc phải dứt khoát.|Nói rõ giữa chỗ đông, không dùng sức ép.', 'Gió dưới trời, gặp gỡ bất ngờ.|Vui thì vui, chưa vội hứa điều lâu dài.',
    'Đầm trên đất, nước tụ lại, người họp mặt.|Có việc đông người thì chuẩn bị kỹ, phòng điều bất ngờ.', 'Cây mọc từ trong đất, lên dần.|Góp nhỏ thành cao, tìm gặp người trên.', 'Đầm cạn nước, khốn khó.|Lúc này nói ít người tin, giữ chí là được.', 'Giếng nước giữa làng, dời làng chứ không dời giếng.|Sửa cái gốc dùng chung, múc cho tới nước.',
    'Lửa trong đầm, đổi mới.|Chờ chín muồi rồi hãy thay, nói cho người ta tin trước.', 'Lửa trên gỗ, cái vạc nấu ăn. Gây dựng nếp mới.|Ngồi đúng chỗ, dùng đúng người.', 'Sấm dồn dập, giật mình.|Sợ một chút rồi cười, nhân đó mà sửa mình.', 'Núi chồng núi, dừng lại.|Đến chỗ nên dừng thì dừng, nghĩ việc trong phận mình.',
    'Cây mọc trên núi, lớn từ từ.|Đi đúng thứ tự, như nhà có đám cưới hỏi.', 'Sấm trên đầm, theo về mà chưa đủ lễ.|Nghĩ tới lâu dài rồi hãy gật đầu.', 'Sấm chớp cùng tới, đầy đủ, rực rỡ.|Lúc trưa nhất thì lo sẵn cho chiều.', 'Lửa trên núi, người lữ khách.|Ở nhờ thì mềm mỏng, giữ gọn hành trang.',
    'Gió theo gió, len vào nhẹ nhàng.|Nói nhỏ, nói nhiều lần, việc lại thông.', 'Hai đầm liền nhau, vui vẻ.|Cùng bạn học hành, vui mà có chừng.', 'Gió thổi trên nước, tan ra.|Gỡ chỗ đông cứng trong lòng, cùng nhau làm một việc chung.', 'Đầm có bờ, nước có hạn.|Đặt chừng mực vừa sức, khắt khe quá thì không bền.',
    'Gió trên đầm, lòng tin thật.|Thật thà tới mức cá heo cũng cảm được.', 'Sấm trên núi, hơi quá một chút.|Việc nhỏ làm được, việc lớn hãy khoan; bay thấp thì hơn.', 'Nước trên lửa, mọi việc đã xong.|Xong rồi càng phải giữ, lơ là thì rối lại.', 'Lửa trên nước, chưa xong.|Con cáo sắp qua sông, đừng ướt đuôi ở bước cuối.'],
  THAN_KD: { 'Phụ Mẫu': 'Cha mẹ, nhà cửa, giấy tờ, bằng cấp, xe cộ, thư từ.', 'Huynh Đệ': 'Anh em, bạn ngang hàng, người cùng tranh phần. Hỏi tiền thì ngại hào này.', 'Tử Tôn': 'Con cháu, thuốc thang, niềm vui, sự bình an.', 'Thê Tài': 'Tiền của, hàng hoá, vợ (khi đàn ông hỏi).', 'Quan Quỷ': 'Công việc, chức phận, chồng (khi đàn bà hỏi). Hỏi bệnh thì là cái bệnh.' },
  THU_Y: { 'Thanh Long': 'vui, rõ ràng', 'Chu Tước': 'lời nói, giấy tờ', 'Câu Trần': 'chậm, đất đai', 'Đằng Xà': 'lo nghĩ, quanh co', 'Bạch Hổ': 'gấp, mạnh', 'Huyền Vũ': 'kín, khuất' },
  QUAI_Y: ['', ['Càn', 'trời', 'cha', 'Kim', 'mạnh, tròn, đứng đầu'], ['Đoài', 'đầm', 'con gái út', 'Kim', 'vui, nói năng'], ['Ly', 'lửa', 'con gái giữa', 'Hỏa', 'sáng, đẹp, bám vào'], ['Chấn', 'sấm', 'con trai cả', 'Mộc', 'động, khởi đầu'], ['Tốn', 'gió', 'con gái cả', 'Mộc', 'len vào, mềm'], ['Khảm', 'nước', 'con trai giữa', 'Thủy', 'hiểm, sâu'], ['Cấn', 'núi', 'con trai út', 'Thổ', 'dừng, giữ'], ['Khôn', 'đất', 'mẹ', 'Thổ', 'thuận, chở che']],
  /* Bát trạch: tốt xấu và lời hiền */
  DU_NIEN: { 'Sinh Khí': [1, 'khởi sắc, làm ăn'], 'Thiên Y': [1, 'sức khoẻ, người giúp'], 'Diên Niên': [1, 'bền lâu, tình nghĩa'], 'Phục Vị': [1, 'yên ổn, học hành'], 'Họa Hại': [-1, 'chuyện vặt, lời qua tiếng lại'], 'Lục Sát': [-1, 'vướng víu tình cảm'], 'Ngũ Quỷ': [-1, 'nóng nảy, thất thoát'], 'Tuyệt Mệnh': [-1, 'mệt mỏi, hao sức'] }
};
(function () {
'use strict';
/* ===== Khung chung của chuyen-gia.js: mượn đồ nghề đã nạp ở menh-ly.js (XNUI.ml). ===== */
  var U = window.XNUI, M = U.ml, d = U.d, nut = U.nut, $ = U.$, $$ = U.$$, hai = U.hai, so = U.so, ngan = U.ngan, sach = U.sach, chon = U.chon, bang = U.bang, hang = U.hang, moc = U.moc;
  var mod = M.mod, nhan = M.nhan, nho = M.nho, noi = M.noi, giang = M.giang, ngheGiang = M.ngheGiang, nganKeo = M.nganKeo, soLuu = M.soLuu, hangNut = M.hangNut, giayVe = M.giayVe, choChu = M.choChu;
  var CAN = XN.CAN, CHI = XN.CHI, CG = XN.cg, BV = '"Be Vietnam Pro", sans-serif';
  function emCuon(o) { o.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); }
  function canChi(t) { return CAN[t % 10] + ' ' + CHI[t % 12]; }

/* ===== Lá số tử vi ===== */
  var T = XN.tv, TV_MAU = ['#27466b', '#1f6b52', '#b3261a', '#8a5600', '#55534c'], SANG_C = { M: 'M', V: 'V', D: 'Đ', B: 'B', H: 'H' }, HOA_C = ['Lộc', 'Quyền', 'Khoa', 'Kỵ'];
  var O_BANG = [5, 6, 7, 8, 4, 9, 3, 10, 2, 1, 0, 11]; // thứ tự ô trên giấy, chừa lòng bàn ở giữa
  var LUU_C = { 'Thái Tuế': 'L.Thái Tuế', 'Tang Môn': 'L.Tang Môn', 'Bạch Hổ': 'L.Bạch Hổ', 'Thiên Khốc': 'L.Khốc', 'Thiên Hư': 'L.Hư', 'Lộc Tồn': 'L.Lộc Tồn', 'Kình Dương': 'L.Kình', 'Đà La': 'L.Đà', 'Thiên Mã': 'L.Mã' };
  function tenPhai(p) { return ['nam', 'toanThu'].filter(function (k) { var a = T.phaiMau(k); return Object.keys(a).every(function (x) { return a[x] === p[x]; }); })[0] || ''; }
  function tenGio(h) { return 'giờ ' + CHI[Math.floor((h + 1) / 2) % 12]; }
  function tvSao(s, k) { return '<span class="tv-h' + s.hanh + (k ? ' tv-chinh' : '') + '">' + s.ten + (s.sang ? '<i>' + SANG_C[s.sang] + '</i>' : '') + (s.hoa !== undefined ? '<em class="tv-hoa' + s.hoa + '">' + HOA_C[s.hoa] + '</em>' : '') + '</span>'; }
  function phuCuaCung(c) { return c.tot.concat(c.xau, c.phu).filter(function (s) { return s.ten.indexOf('Hóa ') !== 0; }); }

  /* Bàn mười hai cung. k: {luu: kết quả luuNien, chon: chi đang chọn, tinh: không bấm được (bản in)} */
  function banTuVi(L, k) {
    k = k || {}; var bo = k.chon === undefined || k.chon === null ? [] : T.tamPhuong(k.chon), v = k.luu, THE = k.tinh ? 'div' : 'button', o = O_BANG.map(function (chi) {
      var c = L.cung[chi], phu = phuCuaCung(c), luu = '';
      if (v) { Object.keys(v.sao).forEach(function (t) { if (v.sao[t] === chi) luu += '<span>' + LUU_C[t] + '</span>'; }); T.HOA.forEach(function (t, i) { if (v.hoaLuu[t] === chi) luu += '<span class="tv-hoa' + i + '">L.' + HOA_C[i] + '</span>'; }); }
      var dau = '<span class="tv-dau"><b>' + c.ten + (c.than ? '<u>Thân</u>' : '') + '</b><small>' + CAN[c.can] + ' ' + CHI[chi] + '</small></span>';
      var chan = '<span class="tv-chan"><small>' + c.vong + '</small><strong>' + c.han + '</strong></span>';
      var van = v ? '<span class="tv-van">' + (v.daiHan === chi ? '<mark>Đại hạn</mark>' : '') + (v.luuDaiHan === chi ? '<mark>LN đại hạn</mark>' : '') + (v.tieuHan === chi ? '<mark>Tiểu hạn</mark>' : '') + '</span>' : '';
      return '<' + THE + (k.tinh ? '' : ' type="button" data-g="cung:' + chi + '"') + ' class="tv-o tv-c' + chi + (c.ten === 'Mệnh' ? ' tv-menh' : '') + (k.chon === chi ? ' tv-chon' : bo.indexOf(chi) >= 0 ? ' tv-bo' : '') + '">' + dau +
        '<span class="tv-cs">' + (c.chinh.length ? nhan(c.chinh, function (s) { return tvSao(s, 1); }) : '<span class="tv-vo">Vô chính diệu</span>') + '</span>' +
        '<span class="tv-phu"><span>' + nhan(c.tot.filter(function (s) { return s.ten.indexOf('Hóa ') !== 0; }), function (s) { return tvSao(s); }) + '</span><span>' + nhan(c.xau.concat(c.phu).filter(function (s) { return s.ten.indexOf('Hóa ') !== 0; }), function (s) { return tvSao(s); }) + '</span></span>' +
        '<span class="tv-gon">+' + phu.length + ' sao</span>' + (luu ? '<span class="tv-luu">' + luu + '</span>' : '') + van + (c.tuan || c.triet ? '<span class="tv-kv">' + (c.tuan ? '<s>Tuần</s>' : '') + (c.triet ? '<s>Triệt</s>' : '') + '</span>' : '') + chan + '</' + THE + '>';
    });
    var g = '<div class="tv-giua"><b>' + (k.ten ? sach(k.ten) : 'Lá số tử vi') + '</b><p>' + ngan(L.duong) + ', ' + tenGio(L.o.h) + '</p><p>Âm lịch ' + L.am.d + '/' + L.am.m + (L.am.nhuan ? ' nhuận' : '') + '/' + L.am.y + '</p><p>' + CAN[L.can] + ' ' + CHI[L.chi] + ', ' + L.amDuong + '</p><p class="tv-dai">' + L.napAm.ten + '</p><p class="tv-dai">' + L.tenCuc + '</p><p class="tv-dai">Mệnh chủ ' + L.menhChu + '</p><p class="tv-dai">Thân chủ ' + L.thanChu + '</p>' + (v ? '<p><mark>Năm ' + v.nam + ', ' + v.tuoi + ' tuổi mụ</mark></p>' : '') + '</div>';
    return '<div class="tv-ban' + (k.day ? ' tv-day' : '') + '">' + o.join('') + g + '</div>';
  }

  function traTuVi(S) {
    return function (a, b) {
      if (a === 'sao') { var y = CG.SAO_Y[b]; return y ? [b, '<p>Sách ví như <b>' + y[0] + '</b>.</p><p>' + y[1] + '</p><p>' + y[2] + '</p>'] : [b, '<p>' + (CG.PHU_Y[b] || 'Sao phụ, xét kèm với chính tinh trong cung.') + '</p>']; }
      if (a !== 'cung') return null;
      var L = S.L, c = L.cung[so(b)], bo = T.tamPhuong(c.chi), v = S.v, r = '<p>' + CG.CUNG_Y[c.ten] + (c.than ? ' Cung <b>Thân</b> cũng đóng ở đây, từ ngoài ba mươi tuổi càng nên xem.' : '') + '</p>';
      if (c.chinh.length) r += '<dl class="tv-dl">' + nhan(c.chinh, function (s) { var y = CG.SAO_Y[s.ten]; return '<dt>' + tvSao(s, 1) + '</dt><dd>Như ' + y[0] + '. ' + (s.sang === 'H' ? y[2] + ' Sao này đang ở chỗ hãm nên mặt ấy dễ lộ hơn.' : y[1] + ' ' + y[2]) + '</dd>'; }) + '</dl>';
      else r += '<p>Cung này không có chính tinh. Người xem thường mượn sao ở cung đối là <b>' + L.cung[bo[1]].ten + '</b>: ' + (L.cung[bo[1]].chinh.map(function (s) { return s.ten; }).join(', ') || 'cũng trống') + '.</p>';
      var p = phuCuaCung(c), co = p.filter(function (s) { return CG.PHU_Y[s.ten]; }), kh = p.filter(function (s) { return !CG.PHU_Y[s.ten]; });
      c.chinh.concat(c.tot).forEach(function (s) { if (s.hoa !== undefined) co.unshift({ ten: T.HOA[s.hoa], hanh: [1, 0, 0, 0][s.hoa], sang: '', kem: s.ten }); });
      if (co.length) r += '<h4>Sao đi kèm</h4><dl class="tv-dl">' + nhan(co, function (s) { return '<dt>' + tvSao(s) + '</dt><dd>' + (s.kem ? 'Đi theo ' + s.kem + '. ' : '') + CG.PHU_Y[s.ten] + '</dd>'; }) + '</dl>';
      if (kh.length) r += '<p class="mo">Còn: ' + kh.map(function (s) { return s.ten; }).join(', ') + '.</p>';
      r += '<h4>Xét kèm</h4><p>Tam hợp: <b>' + L.cung[bo[0]].ten + '</b> (' + CHI[bo[0]] + ') và <b>' + L.cung[bo[2]].ten + '</b> (' + CHI[bo[2]] + '). Xung chiếu: <b>' + L.cung[bo[1]].ten + '</b> (' + CHI[bo[1]] + ').</p><p>Vòng Tràng Sinh: ' + c.vong + ', ' + (CG.TRANG_Y[c.vong] || '') + '.' + (c.tuan ? ' Có Tuần: khí ở đây nhẹ đi.' : '') + (c.triet ? ' Có Triệt: như bị cắt ngang, trẻ thấy rõ, lớn thì bớt.' : '') + '</p><p>Đại hạn mười năm: từ ' + c.han + ' đến ' + (c.han + 9) + ' tuổi mụ, tức ' + (L.am.y + c.han - 1) + ' đến ' + (L.am.y + c.han + 8) + '.</p>';
      if (v && (v.daiHan === c.chi || v.tieuHan === c.chi)) r += '<p><b>Năm ' + v.nam + ':</b> ' + [v.daiHan === c.chi ? 'đại hạn đang ở cung này' : '', v.tieuHan === c.chi ? 'tiểu hạn đi tới đây' : ''].filter(Boolean).join(', ') + '.</p>';
      return [c.ten + ' ở ' + CHI[c.chi], r];
    };
  }

  /* Ô khai ngày sinh dùng cho cả lá số chính và lá số thứ hai */
  function khaiTV(k) {
    return U.oNgay(k, 'Ngày sinh', { d: '', m: '', y: XN.cc.NAM_SINH }) + '<label>Ngày trên là<select name="' + k + 'l">' + chon([['', 'Dương lịch'], ['am', 'Âm lịch'], ['nhuan', 'Âm lịch, tháng nhuận']], '') + '</select></label><label>Giờ sinh<select name="' + k + 'h">' + chon([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23].map(function (h) { return [h, hai(h) + ':00 đến ' + hai(h) + ':59, ' + tenGio(h)]; }), 12) + '</select></label><label>Giới tính<select name="' + k + 'g">' + chon([['', 'Nam'], ['1', 'Nữ']], '') + '</select></label>';
  }
  function docTV(f, k) {
    var l = f[k + 'l'].value, n = { d: so(f[k + 'd'].value), m: so(f[k + 'm'].value), y: so(f[k + 'y'].value) };
    if (!(n.y >= 1900 && n.y <= 2100)) return null;
    if (l) { n = XN.sangDuong(n.d, n.m, n.y, l === 'nhuan'); if (!n) return null; n = { d: n.d, m: n.m, y: n.y }; } else if (!XN.hopLe(n.d, n.m, n.y)) return null;
    n.h = so(f[k + 'h'].value); n.nu = !!f[k + 'g'].value; return n;
  }
  function dienTV(f, k, x) { U.dat(f, k, x); f[k + 'l'].value = ''; f[k + 'h'].value = x.h; f[k + 'g'].value = x.nu ? '1' : ''; }
  var SAI_TV = 'Ngày này không có thật, hoặc nằm ngoài khoảng 1900 đến 2100. Chọn âm lịch thì xem lại tháng thiếu và tháng nhuận.';

  U.dung['la-so-tu-vi'] = function (g) {
    var SO = soLuu('tu-vi'), nay = new Date(), S = { mau: true, ten: '', ghi: '', o: { d: 15, m: 8, y: 1992, h: 9, nu: false }, phai: nho('tu-vi.phai') || T.phaiMau('nam'), nam: nay.getFullYear(), day: nho('tu-vi.day'), chon: null, hai: null, tenHai: '' }, bao = [], goc = M.theoLink(XN.lk.docTuVi);
    var amNay = XN.sangAm(nay.getDate(), nay.getMonth() + 1, nay.getFullYear()); if (amNay && amNay.y) S.nam = amNay.y;
    function tinh() { S.L = T.laSo(Object.assign({}, S.o, { phai: S.phai })); S.v = T.luuNien(S.L, S.nam); if (S.hai) S.L2 = T.laSo(Object.assign({}, S.hai, { phai: S.phai })); }
    function doi(o, ten, mau) { S.o = { d: o.d, m: o.m, y: o.y, h: o.h, nu: !!o.nu }; if (o.phai) S.phai = Object.assign(T.phaiMau('nam'), o.phai); S.ghi = o.ghi || ''; S.ten = ten || ''; S.mau = !!mau; S.chon = null; tinh(); bao.forEach(function (f) { f(); }); }
    tinh(); ngheGiang(g, traTuVi(S));
    g.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('.tv-chinh-ban .tv-o'); if (!b) return; S.chon = so(b.getAttribute('data-g').split(':')[1]); var bo = T.tamPhuong(S.chon); $$('.tv-chinh-ban .tv-o', g).forEach(function (x) { var c = so(x.getAttribute('data-g').split(':')[1]); x.classList.toggle('tv-chon', c === S.chon); x.classList.toggle('tv-bo', bo.indexOf(c) >= 0); }); });
    function phep() { var t = tenPhai(S.phai); return (t === 'nam' ? 'Nam phái. ' : t === 'toanThu' ? 'theo Tử Vi Đẩu Số Toàn Thư. ' : 'tự chọn. ') + Object.keys(T.PHAI).map(function (k) { return T.PHAI[k][0] + ': ' + T.PHAI[k][1][S.phai[k]]; }).join('; ') + '.'; }

    function trangLaSo(o) {
      var cu_ = SO.doc(), ds = soLuu('bat-tu').doc().filter(function (x) { return x.du && !x.du.khongGio; });
      o.innerHTML = noi('day-tre', cu_.length ? '<p>Sổ cũ tôi vẫn để đây, bấm tên là mở lại.</p>' : '<p>Cho tôi xin ngày giờ sinh. Tử vi cần giờ, lệch một giờ là đổi cả lá số.</p><p>Tôi bày sẵn một lá mẫu để bạn xem trước.</p>') + '<div class="ml-so-luu" hidden></div>' +
        '<details class="ml-khai" open><summary>Ngày giờ sinh</summary><form class="mau"><label class="rong">Tên trên lá số<input name="ten" maxlength="60" autocomplete="off" placeholder="Để trống cũng được"></label>' + khaiTV('n') + (ds.length ? '<label class="rong">Lấy từ sổ Bát Tự<select name="bt">' + chon([['', 'Chọn một hồ sơ']].concat(ds.map(function (x, i) { return [i, sach(x.ten)]; })), '') + '</select></label>' : '') +
        '<details class="rong ml-kyhon"><summary>Cách an sao, chọn theo phái</summary><div class="mau"><label class="rong">Bộ quy tắc<select name="bo">' + chon([['nam', 'Nam phái (thường dùng ở Việt Nam)'], ['toanThu', 'Tử Vi Đẩu Số Toàn Thư'], ['', 'Tự chọn từng điều']], '') + '</select></label>' + nhan(Object.keys(T.PHAI), function (k) { var p = T.PHAI[k]; return '<label class="rong">' + p[0] + '<select name="p_' + k + '">' + chon(Object.keys(p[1]).map(function (v) { return [v, p[1][v]]; }), '') + '</select></label>'; }) + '</div></details>' +
        '<div class="hang rong">' + nut + ' chinh" data-lap>An lá số</button></div><p class="loi-nhap rong" role="alert" hidden></p></form></details><div class="ml-kq"></div><div class="tv-doc"></div><div class="ml-duoi"></div>';
      var f = $('form', o), loi = $('.loi-nhap', f), kq = $('.ml-kq', o), khai = $('.ml-khai', o); $('[data-lap]', f).type = 'submit';
      function dienPhai() { f.bo.value = tenPhai(S.phai); Object.keys(T.PHAI).forEach(function (k) { f['p_' + k].value = S.phai[k]; }); }
      f.bo.onchange = function () { if (f.bo.value) { var p = T.phaiMau(f.bo.value); Object.keys(p).forEach(function (k) { f['p_' + k].value = p[k]; }); } };
      Object.keys(T.PHAI).forEach(function (k) { f['p_' + k].onchange = function () { var p = {}; Object.keys(T.PHAI).forEach(function (x) { p[x] = f['p_' + x].value; }); f.bo.value = tenPhai(p); }; });
      if (f.bt) f.bt.onchange = function () { var x = ds[so(f.bt.value)]; if (x) { dienTV(f, 'n', x.du); f.ten.value = x.ten; } };
      f.onsubmit = function (e) {
        e.preventDefault(); var n = docTV(f, 'n'); loi.hidden = !!n; if (!n) { loi.textContent = SAI_TV; return; }
        n.phai = {}; Object.keys(T.PHAI).forEach(function (k) { n.phai[k] = f['p_' + k].value; }); nho('tu-vi.phai', n.phai); if (!S.mau && ['d', 'm', 'y', 'h', 'nu'].every(function (k) { return n[k] === S.o[k]; })) n.ghi = S.ghi; M.boLink(); doi(n, f.ten.value.trim()); khai.open = false; emCuon(kq);
      };
      function dien() { dienTV(f, 'n', S.o); f.ten.value = S.ten; dienPhai(); }
      function moSo() { SO.ve($('.ml-so-luu', o), function (x) { M.boLink(); doi(x.du, x.ten); dien(); khai.open = false; }, 'Sổ của bạn'); }
      function veBan() {
        kq.innerHTML = '<div class="ml-dau-kq"><p class="ml-ten-kq">' + (S.mau ? '<span class="ml-chip ml-mau">Lá số mẫu</span> ' : '') + '<b>' + (S.ten ? sach(S.ten) : 'Sinh ' + ngan(S.L.duong)) + '</b> <small>' + tenGio(S.o.h) + ', ' + (S.o.nu ? 'nữ' : 'nam') + '</small></p></div>' + (S.L.sangMai ? '<div class="ghi-chu"><p>Sinh sau 23 giờ nên tính sang ngày ' + ngan(S.L.duong) + '. Muốn giữ ngày cũ thì đổi ở phần cách an sao.</p></div>' : '') +
          '<div class="hang tv-lop"><label class="tich"><input type="checkbox" data-day' + (S.day ? ' checked' : '') + '> Hiện đủ sao</label><span class="tv-nam">Năm xem ' + nut + ' gon" data-n="-1" aria-label="Năm trước">−</button><b>' + S.nam + '</b>' + nut + ' gon" data-n="1" aria-label="Năm sau">+</button></span></div>' +
          '<div class="tv-khung tv-chinh-ban" tabindex="0" role="region" aria-label="Bàn mười hai cung">' + banTuVi(S.L, { ten: S.ten, luu: S.v, chon: S.chon, day: S.day }) + '</div><p class="mo">Bấm vào cung nào, ông Đồ đọc cung ấy, ba cung tam hợp và xung chiếu sáng lên theo. Số ở góc là tuổi bắt đầu đại hạn. Chữ nhỏ sau tên sao: M miếu, V vượng, Đ đắc, B bình, H hãm.</p>';
        $('[data-day]', kq).onchange = function () { S.day = this.checked; nho('tu-vi.day', S.day); $('.tv-ban', kq).classList.toggle('tv-day', S.day); };
        $$('[data-n]', kq).forEach(function (b) { b.onclick = function (e) { e.preventDefault(); var n = S.nam + so(b.dataset.n); if (n < S.L.am.y || n > S.L.am.y + 119) return; S.nam = n; tinh(); bao.forEach(function (x) { x(1); }); var z = $('[data-n="' + b.dataset.n + '"]', kq); if (z) z.focus({ preventScroll: true }); }; });
      }
      function ve(chiNam) {
        veBan(); $('.tv-doc', o).innerHTML = docLaSo(S); if (chiNam === 1) return;
        hangNut($('.ml-duoi', o), { so: SO, goiY: S.ten ? S.ten : 'Lá số ' + ngan(S.L.duong).replace(/\//g, '-'), du: function () { return Object.assign({ phai: S.phai, ghi: S.ghi }, S.o); }, ghi: function (x) { S.ghi = x; }, sau: moSo, tep: function () { return 'la-so-tu-vi.png'; }, link: { loi: 'Link mở lại đúng lá số này. Link có ghi ngày giờ sinh, giới tính và cách an sao. Tên thì không ghi.', duoi: function () { return XN.lk.vietTuVi(S.o, S.phai); } }, chu: chuTV, anh: anhTV, giay: giayTV, phep: phep });
      }
      bao.push(ve); moSo(); dien(); if (goc) { doi(goc); dien(); khai.open = false; } else if (cu_.length) { doi(cu_[0].du, cu_[0].ten); dien(); khai.open = false; } else { f.nd.value = f.nm.value = ''; f.ny.value = XN.cc.NAM_SINH; ve(); }
    }
    function docLaSo(S) {
      var L = S.L, m = L.cung[L.menh], t = L.cung[L.than], c = T.cachCuc(L), ten = function (x) { return x.chinh.map(function (s) { return s.ten + (s.sang ? ' (' + T.TEN_SANG[s.sang] + ')' : ''); }).join(', ') || 'không có chính tinh'; };
      return '<h3>Đọc theo thứ tự</h3>' + hang([['Âm dương', L.amDuong + ', Mệnh ở ' + CHI[L.menh] + '. ' + (L.thuanLy ? 'Âm dương thuận lý.' : 'Âm dương nghịch lý, sách bảo phải gắng hơn một chút.')], ['Mệnh và cục', L.menhCuc + ' (' + L.napAm.ten + ', ' + L.tenCuc + ').'], ['Cung Mệnh', ten(m) + '. ' + (m.chinh[0] ? CG.SAO_Y[m.chinh[0].ten][1] : '')], ['Cung Thân', 'Đóng ở ' + t.ten + ': ' + ten(t) + '.'], ['Tứ hóa năm sinh', L.hoa.map(function (s, i) { return s + ' hóa ' + HOA_C[i] + ' ở ' + L.cung[L.sao[s]].ten; }).join('; ') + '.'], ['Tuần, Triệt', 'Tuần ở ' + L.tuan.map(function (x) { return CHI[x]; }).join(', ') + '. Triệt ở ' + L.triet.map(function (x) { return CHI[x]; }).join(', ') + '.']]) +
        (c.length ? '<h4>Cách cục có trên lá này</h4><ul class="ml-qh">' + nhan(c, function (x) { return '<li><b>' + x[0] + '</b><p>' + x[1] + '</p></li>'; }) + '</ul>' : '');
    }
    function bangHan() { var L = S.L; return bang(['Tuổi mụ', 'Năm', 'Cung', 'Chính tinh', 'Tứ hóa theo can cung'], L.cung.slice().sort(function (a, b) { return a.han - b.han; }).slice(0, 10).map(function (c) { var r = [c.han + ' đến ' + (c.han + 9), (L.am.y + c.han - 1) + ' đến ' + (L.am.y + c.han + 8), '<b>' + c.ten + '</b>, ' + CAN[c.can] + ' ' + CHI[c.chi], c.chinh.map(function (s) { return s.ten; }).join(', ') || 'vô chính diệu', T.luuNien(L, L.am.y + c.han - 1).hoaDaiHan.map(function (s, i) { return s + ' ' + HOA_C[i]; }).join(', ')]; if (S.v.daiHan === c.chi) r.lop = 'noi'; return r; })); }

    function trangHan(o) {
      function ve() {
        var L = S.L, v = S.v, ten = function (c) { return c === null ? 'chưa vào đại hạn' : '<b>' + L.cung[c].ten + '</b> (' + CHI[c] + ')'; };
        o.innerHTML = noi('ngam-trang', '<p>Đại hạn mười năm như một vụ lúa, tiểu hạn là một mùa trong vụ ấy. Xem vụ trước rồi hãy xem mùa.</p>') + '<div class="hang tv-lop"><span class="tv-nam">Năm xem ' + nut + ' gon" data-n="-1" aria-label="Năm trước">−</button><b>' + v.nam + '</b>' + nut + ' gon" data-n="1" aria-label="Năm sau">+</button></span></div><h3>Năm ' + v.nam + ' ' + CAN[v.can] + ' ' + CHI[v.chi] + ', ' + v.tuoi + ' tuổi mụ</h3>' +
          hang([['Đại hạn', ten(v.daiHan) + (v.hoaDaiHan ? '. Tứ hóa: ' + v.hoaDaiHan.map(function (s, i) { return s + ' ' + HOA_C[i]; }).join(', ') + '.' : '')], ['Lưu niên đại hạn', ten(v.luuDaiHan)], ['Tiểu hạn', ten(v.tieuHan)], ['Lưu Thái Tuế', ten(v.chi)], ['Tứ hóa của năm', v.hoa.map(function (s, i) { return s + ' ' + HOA_C[i] + ' ở ' + L.cung[L.sao[s]].ten; }).join('; ') + '.']]) +
          '<h3>Mười hai tháng âm</h3>' + bang(['Tháng', 'Cung nguyệt hạn', 'Chính tinh'], v.thang.map(function (c, i) { return [i ? i + 1 : 'Giêng', '<b>' + L.cung[c].ten + '</b>, ' + CHI[c], L.cung[c].chinh.map(function (s) { return s.ten; }).join(', ') || 'vô chính diệu']; })) + '<h3>Các đại hạn</h3>' + bangHan() + '<p class="mo">Hạn là tên một khoảng thời gian, không phải tai hoạ. Nguyệt hạn tính theo lối khởi từ cung tiểu hạn, đếm ngược tới tháng sinh rồi xuôi tới giờ sinh.</p>';
        $$('[data-n]', o).forEach(function (b) { b.onclick = function (e) { e.preventDefault(); var n = S.nam + so(b.dataset.n); if (n < L.am.y || n > L.am.y + 119) return; S.nam = n; tinh(); bao.forEach(function (x) { x(1); }); }; });
      } bao.push(ve); ve();
    }
    function trangHai(o) {
      o.innerHTML = noi('dong-vien', '<p>Đặt hai lá cạnh nhau để nhìn cho dễ. Hợp hay không còn ở cách hai người đối đãi, giấy không quyết được.</p>') + '<details class="ml-khai" open><summary>Người thứ hai</summary><form class="mau"><label class="rong">Tên<input name="ten" maxlength="60" autocomplete="off"></label>' + khaiTV('h') + '<label class="rong" data-tu>Lấy từ sổ<select name="so"></select></label><div class="hang rong">' + nut + ' chinh" data-xem>Đặt cạnh nhau</button></div><p class="loi-nhap rong" role="alert" hidden></p></form></details><div class="ml-kq"></div>';
      var f = $('form', o), kq = $('.ml-kq', o), loi = $('.loi-nhap', o), a; $('[data-xem]', o).type = 'submit';
      function lay() { a = SO.doc(); $('[data-tu]', o).hidden = !a.length; f.so.innerHTML = chon([['', 'Chọn một hồ sơ']].concat(a.map(function (x, i) { return [i, sach(x.ten)]; })), ''); }
      f.so.onfocus = lay; lay(); f.so.onchange = function () { var x = a[so(f.so.value)]; if (x) { dienTV(f, 'h', x.du); f.ten.value = x.ten; } };
      f.onsubmit = function (e) { e.preventDefault(); var n = docTV(f, 'h'); loi.hidden = !!n; if (!n) { loi.textContent = SAI_TV; return; } S.hai = n; S.tenHai = f.ten.value.trim(); tinh(); ve(); $('.ml-khai', o).open = false; emCuon(kq); };
      function quanHe(x, y) { var k = mod(x - y, 12); return k === 0 ? 'cùng chi' : k === 6 ? 'lục xung' : k === 4 || k === 8 ? 'tam hợp' : mod(x + y, 12) === 1 ? 'lục hợp' : mod(x + y, 12) === 7 ? 'lục hại' : 'bình thường'; }
      function ve() {
        if (!S.hai) { kq.innerHTML = ''; return; } var A = S.L, B2 = S.L2, tA = S.ten || 'Người thứ nhất', tB = S.tenHai || 'Người thứ hai', ct = function (L, c) { return L.cung[c].chinh.map(function (s) { return s.ten; }).join(', ') || 'vô chính diệu'; }, tim = function (L, t) { return L.cung.filter(function (c) { return c.ten === t; })[0].chi; };
        kq.innerHTML = '<div class="tv-doi"><div><h3>' + sach(tA) + '</h3><div class="tv-khung">' + banTuVi(A, { ten: S.ten, tinh: 1, day: 0 }) + '</div></div><div><h3>' + sach(tB) + '</h3><div class="tv-khung">' + banTuVi(B2, { ten: S.tenHai, tinh: 1, day: 0 }) + '</div></div></div>' +
          bang(['Xét', sach(tA), sach(tB), 'Hai bên'], [['Tuổi', CAN[A.can] + ' ' + CHI[A.chi], CAN[B2.can] + ' ' + CHI[B2.chi], quanHe(A.chi, B2.chi)], ['Nạp âm', A.napAm.ten, B2.napAm.ten, A.napAm.hanh === B2.napAm.hanh ? 'cùng hành ' + A.napAm.hanh : A.napAm.hanh + ' và ' + B2.napAm.hanh], ['Cung Mệnh', CHI[A.menh] + ': ' + ct(A, A.menh), CHI[B2.menh] + ': ' + ct(B2, B2.menh), quanHe(A.menh, B2.menh)], ['Cung Thân', CHI[A.than] + ', ' + A.cung[A.than].ten, CHI[B2.than] + ', ' + B2.cung[B2.than].ten, quanHe(A.than, B2.than)], ['Phu Thê', CHI[tim(A, 'Phu Thê')] + ': ' + ct(A, tim(A, 'Phu Thê')), CHI[tim(B2, 'Phu Thê')] + ': ' + ct(B2, tim(B2, 'Phu Thê')), ''], ['Phúc Đức', CHI[tim(A, 'Phúc Đức')] + ': ' + ct(A, tim(A, 'Phúc Đức')), CHI[tim(B2, 'Phúc Đức')] + ': ' + ct(B2, tim(B2, 'Phúc Đức')), ''], ['Cục', A.tenCuc, B2.tenCuc, '']]) + '<div class="hang">' + nut + '" data-in>In hai lá số</button></div>';
        $('[data-in]', kq).onclick = function () { M.inGiay('<h2>' + sach(tA) + ' và ' + sach(tB) + '</h2>' + banTuVi(A, { ten: tA, tinh: 1, day: 1 }) + '<div class="ml-ngat"></div>' + banTuVi(B2, { ten: tB, tinh: 1, day: 1 }) + $('.cuon', kq).outerHTML, { thay: nho('thay') || {}, phep: phep() }); };
      } bao.push(function (x) { if (x !== 1) ve(); });
    }
    function trangTra(o) {
      M.soTra(o, [['Mười bốn chính tinh', bang(['Sao', 'Ví như', 'Mặt sáng', 'Cần để ý'], T.CHINH.map(function (t) { var y = CG.SAO_Y[t]; return ['<b>' + t + '</b>', y[0], y[1], y[2]]; }))], ['Miếu, vượng, đắc, bình, hãm', bang(['Sao'].concat(CHI), T.CHINH.map(function (t) { return ['<b>' + t + '</b>'].concat(String(T.SANG[t]).split('').map(function (x) { return SANG_C[x] || x; })); })) + '<p class="mo">M miếu, V vượng, Đ đắc, B bình, H hãm.</p>'], ['Mười hai cung', bang(['Cung', 'Xem việc gì'], T.CUNG.map(function (t) { return ['<b>' + t + '</b>', CG.CUNG_Y[t]]; }))], ['Phụ tinh thường gặp', bang(['Sao', 'Ý chính'], Object.keys(CG.PHU_Y).map(function (t) { return ['<b>' + t + '</b>', CG.PHU_Y[t]]; }))],
        ['Tứ hóa theo can năm', bang(['Can'].concat(HOA_C), CAN.map(function (c, i) { var y = 1984 + i, h = T.luuNien(S.L, y + (y < S.L.am.y ? 60 : 0)).hoa; return ['<b>' + c + '</b>'].concat(h); })) + '<p class="mo">Theo cách an sao bạn đang chọn. Hàng Canh và hàng Nhâm là hai chỗ các sách chép khác nhau.</p>'],
        ['Hai bộ quy tắc khác nhau chỗ nào', bang(['Chỗ khác', 'Nam phái', 'Toàn Thư'], Object.keys(T.PHAI).map(function (k) { var p = T.PHAI[k]; return ['<b>' + p[0] + '</b>', p[1][p[2]], p[1][p[3]]]; }))]], '<p>Sổ của tôi chép gọn. Gõ tên sao, tên cung là ra.</p>');
    }

    function chuTV() { var L = S.L; return 'Lá số tử vi' + (S.ten ? ' của ' + S.ten : '') + ', sinh ' + ngan(L.duong) + ' ' + tenGio(S.o.h) + ' (' + (S.o.nu ? 'nữ' : 'nam') + ')\n' + CAN[L.can] + ' ' + CHI[L.chi] + ', ' + L.amDuong + ', ' + L.napAm.ten + ', ' + L.tenCuc + '\n' + T.CUNG.map(function (t) { var c = L.cung.filter(function (x) { return x.ten === t; })[0]; return t + (c.than ? ' (Thân)' : '') + ' ở ' + CHI[c.chi] + ', hạn ' + c.han + ': ' + c.chinh.concat(phuCuaCung(c)).map(function (s) { return s.ten + (s.sang ? ' ' + SANG_C[s.sang] : '') + (s.hoa !== undefined ? ' hóa ' + HOA_C[s.hoa] : ''); }).join(', ') + (c.tuan ? ', Tuần' : '') + (c.triet ? ', Triệt' : ''); }).join('\n') + '\nPhép tính: ' + phep() + '\nLập tại www.lichxua.com'; }
    function giayTV() { return '<h2>Lá số tử vi' + (S.ten ? ' của ' + sach(S.ten) : '') + '</h2>' + banTuVi(S.L, { ten: S.ten, luu: S.v, tinh: 1, day: 1 }) + '<div class="ml-ngat"></div>' + docLaSo(S) + '<h3>Các đại hạn</h3>' + bangHan() + '<p>Lập tại www.lichxua.com. Tri thức truyền thống, để tham khảo.</p>'; }
    function anhTV() {
      return choChu().then(function () {
        var L = S.L, W = 1600, H = 2000, v = giayVe(W, H), x = v.x, w = 370, h = 430, X0 = 60, Y0 = 120, VT = { 5: [0, 0], 6: [1, 0], 7: [2, 0], 8: [3, 0], 4: [0, 1], 9: [3, 1], 3: [0, 2], 10: [3, 2], 2: [0, 3], 1: [1, 3], 0: [2, 3], 11: [3, 3] };
        v.chu('Lá số tử vi', 70, 105, 46, '#b3261a'); v.chu('www.lichxua.com', W - 70, 102, 28, '#1b1a18', 'right');
        L.cung.forEach(function (c) {
          var a = X0 + VT[c.chi][0] * w, b = Y0 + VT[c.chi][1] * h; v.khung(a, b, w, h, c.ten === 'Mệnh' ? 8 : 4, c.ten === 'Mệnh' ? '#b3261a' : '#1b1a18', '#fdfdf9');
          v.chu(c.ten + (c.than ? ' · Thân' : ''), a + 14, b + 36, 28, '#1b1a18', 'left', 230); v.chu(CAN[c.can] + ' ' + CHI[c.chi], a + w - 14, b + 34, 20, '#625e55', 'right', 0, 600, BV);
          var y = b + 74; (c.chinh.length ? c.chinh : [{ ten: 'Vô chính diệu', hanh: 4 }]).forEach(function (s) { v.chu(s.ten + (s.sang ? ' (' + SANG_C[s.sang] + ')' : '') + (s.hoa !== undefined ? ' ' + HOA_C[s.hoa] : ''), a + w / 2, y, 28, TV_MAU[s.hanh], 'center', w - 30); y += 32; });
          [c.tot, c.xau.concat(c.phu)].forEach(function (ds, i) { var yy = b + 156; ds.filter(function (s) { return s.ten.indexOf('Hóa ') !== 0; }).slice(0, 11).forEach(function (s) { v.chu(s.ten + (s.sang ? ' ' + SANG_C[s.sang] : '') + (s.hoa !== undefined ? ' ' + HOA_C[s.hoa] : ''), a + (i ? w / 2 + 6 : 14), yy, 18, TV_MAU[s.hanh], 'left', w / 2 - 22, 600, BV); yy += 22; }); });
          v.chu(c.vong + (c.tuan ? ' · Tuần' : '') + (c.triet ? ' · Triệt' : ''), a + 14, b + h - 14, 20, '#625e55', 'left', 240, 600, BV); v.chu(String(c.han), a + w - 14, b + h - 14, 30, '#b3261a', 'right');
        });
        var m = X0 + 2 * w, y0 = Y0 + h + 90; [[S.ten || 'Lá số tử vi', 54, '#b3261a'], ['Sinh ' + ngan(L.duong) + ', ' + tenGio(S.o.h), 32], ['Âm lịch ' + L.am.d + '/' + L.am.m + (L.am.nhuan ? ' nhuận' : '') + '/' + L.am.y, 32], [CAN[L.can] + ' ' + CHI[L.chi] + ', ' + L.amDuong, 34], [L.napAm.ten + ', ' + L.tenCuc, 32], [L.menhCuc, 28], ['Mệnh chủ ' + L.menhChu + ', Thân chủ ' + L.thanChu, 28], [{ nam: 'An sao theo Nam phái', toanThu: 'An sao theo Toàn Thư' }[tenPhai(S.phai)] || 'Cách an sao tự chọn', 26, '#625e55']].forEach(function (z, i) { v.chu(z[0], m, y0 + i * 78, z[1], z[2] || '#1b1a18', 'center', 2 * w - 60, i ? 600 : 800, i ? BV : 0); });
        v.chu('Lá số là gương soi, không phải bản án.', W / 2, H - 78, 34, '#1b1a18', 'center', W - 160); return v.c;
      });
    }
    nganKeo(g, [['la-so', 'Lá số', trangLaSo, 'ban-tinh'], ['han', 'Vận hạn', trangHan, 'to-lich'], ['hai', 'Hai lá số', trangHai, 'bat-tay'], ['tra', 'Sổ tra', trangTra, 'but-nghien']]);
  };

/* ===== Gieo quẻ: Lục Hào, Mai Hoa, 64 quẻ ===== */
  var K = XN.kd, Q_MAU = ['#1f6b52', '#b3261a', '#8a5600', '#55534c', '#27466b'], TEN_XU = { 6: ['Lão âm', 'ba sấp, hào động'], 7: ['Thiếu dương', 'hai sấp một ngửa'], 8: ['Thiếu âm', 'hai ngửa một sấp'], 9: ['Lão dương', 'ba ngửa, hào động'] };
  /* Hình một quẻ, hào sơ ở dưới. dong: các hào động tô đỏ. n = số hào đã có (đang gieo dở). */
  function hinhQue(H, dong, cao, ten) {
    var n = H.length, s = '', t = n > 3 || cao < 40 ? 6 : 3;
    for (var i = 0; i < t; i++) { var y = (t - 1 - i) * 11 + 1, m = (dong || []).indexOf(i) >= 0 ? 'var(--do)' : 'var(--muc)'; s += i >= n ? '<path d="M2 ' + (y + 3) + 'H58" stroke="var(--vach2)" stroke-width="1.5" stroke-dasharray="3 5"/>' : H[i] ? '<rect x="2" y="' + y + '" width="56" height="7" fill="' + m + '"/>' : '<path d="M2 ' + y + 'h23v7h-23zM35 ' + y + 'h23v7h-23z" fill="' + m + '"/>'; }
    return '<svg class="gq-hinh" viewBox="0 0 60 ' + (t * 11 - 2) + '" height="' + (cao || 66) + '" ' + (ten ? 'role="img" aria-label="' + ten + '"' : 'aria-hidden="true"') + '>' + s + '</svg>';
  }
  function yQue(so_) { return (CG.QUE_Y[so_] || '|').split('|'); }
  function tenHao(i, duong) { return i === 0 ? 'hào Sơ' : i === 5 ? 'hào Thượng' : 'hào ' + ['', 'Nhị', 'Tam', 'Tứ', 'Ngũ'][i]; }
  function gioNay() { var n = new Date(); return { d: n.getDate(), m: n.getMonth() + 1, y: n.getFullYear(), h: n.getHours(), p: n.getMinutes() }; }
  /* Bốn trụ và ngày âm của lúc gieo. Từ 23 giờ tính sang ngày mới nếu chọn ranh giờ Tý. */
  function lucGieo(t, ranh) {
    var L = XN.bt.laSo({ d: t.d, m: t.m, y: t.y, h: t.h, p: t.p, mui: 7, heGio: 'dan', kinhDo: 105.85, ranh: ranh, chieu: '' }), n = t;
    if (ranh === 'gioTy' && t.h === 23) { var k = new Date(t.y, t.m - 1, t.d + 1); n = { d: k.getDate(), m: k.getMonth() + 1, y: k.getFullYear() }; }
    return { nam: L.tru[0].tru, thang: L.tru[1].tru, ngay: L.tru[2].tru, gio: L.tru[3].tru, chiGio: Math.floor((t.h + 1) / 2) % 12, am: XN.sangAm(n.d, n.m, n.y) };
  }
  function chuLuc(u) { return 'Năm ' + canChi(u.nam) + ', tháng ' + canChi(u.thang) + ', ngày ' + canChi(u.ngay) + ', giờ ' + canChi(u.gio); }
  function khaiLuc(k) { return U.oNgay(k, 'Lúc gieo', gioNay()) + '<label>Giờ, phút<input type="time" name="' + k + 't" required></label><label>Ngày mới bắt đầu<select name="' + k + 'r">' + chon([['gioTy', 'Từ 23 giờ (giờ Tý)'], ['nuaDem', 'Từ 0 giờ']], 'gioTy') + '</select></label>'; }
  function dienLuc(f, k, t, r) { U.dat(f, k, t); f[k + 't'].value = hai(t.h) + ':' + hai(t.p || 0); f[k + 'r'].value = r; }
  function docLuc(f, k) { var n = U.lay(f, k), g = /^(\d+):(\d+)/.exec(f[k + 't'].value); return n && g ? { d: n.d, m: n.m, y: n.y, h: +g[1], p: +g[2] } : null; }
  function theQue(so_, H, them) { var y = yQue(so_), q = K.ten(H), c = K.cungCua(H); return ['Quẻ ' + so_ + ', ' + q.du, '<div class="gq-the">' + hinhQue(H, [], 84, q.du) + '<div><p><b>Ý quẻ:</b> ' + y[0] + '</p><p><b>Nên làm:</b> ' + y[1] + '</p></div></div><p>Trên là ' + K.DON[q.t][0] + ' (' + CG.QUAI_Y[q.t][1] + '), dưới là ' + K.DON[q.h][0] + ' (' + CG.QUAI_Y[q.h][1] + '). Thuộc cung ' + K.DON[c.cung][0] + ', hành ' + K.DON[c.cung][3] + ', ' + K.DOI[c.doi] + '.</p>' + (them || ''), 'chep-sach']; }
  function moiQue() { var r = []; for (var h = 1; h < 9; h++) for (var t = 1; t < 9; t++) { var H = K.haoCua(t, h); r.push({ H: H, q: K.ten(H) }); } return r.sort(function (a, b) { return a.q.so - b.q.so; }); }

  U.dung['gieo-que'] = function (g) {
    var SO = soLuu('gieo-que'), QUE = moiQue(), mo, moMai = null, moLuc = null, goc = M.theoLink(XN.lk.docQue), ranh = nho('gieo-que.ranh') || 'gioTy';
    var S = { ds: [7, 8, 7, 9, 8, 7], luc: { d: 15, m: 8, y: 2026, h: 9, p: 0 }, viec: 1, hoi: '', ghi: '', ten: '', mau: true }, A = { t: 7, h: 6, dong: 3, cach: 'gio', so: '', luc: null, hoi: '', ghi: '', mau: true };
    function tinhL() { var x = K.tuXu(S.ds); S.u = lucGieo(S.luc, ranh); S.L = K.lucHao(x.H, x.dong, { thang: S.u.thang, ngay: S.u.ngay }); S.D = K.dungThan(S.L, K.DUNG[S.viec][1]); }
    tinhL();
    ngheGiang(g, function (a, b) {
      if (a === 'que') { var x = QUE[so(b) - 1]; return theQue(x.q.so, x.H); }
      if (a === 'quai') { var q = CG.QUAI_Y[b]; return ['Quẻ ' + q[0], '<div class="gq-the">' + hinhQue(K.DON[b][4], [], 60, q[0]) + '<div><p>Tượng <b>' + q[1] + '</b>, hành ' + q[3] + '.</p><p>Người: ' + q[2] + '.</p><p>Tính: ' + q[4] + '.</p></div></div>']; }
      if (a !== 'hao') return null;
      var L = S.L, h = L.hao[so(b)], t = K.THAN[h.than], r = '<p><b>' + t + '</b> ' + canChi2(h) + ', hành ' + K.HANH[h.hanh] + '. ' + CG.THAN_KD[t] + '</p><p><b>' + K.THU[h.thu] + ':</b> ' + CG.THU_Y[K.THU[h.thu]] + '</p><p><b>Sức trong tháng ' + CHI[L.luc.thang % 12] + ':</b> ' + K.MUA[h.mua] + '.' + (h.dau.length ? ' Dấu hiệu: ' + h.dau.join(', ') + '.' : '') + (h.khong ? ' Rơi vào tuần không, việc chưa thành hình, đợi hết tuần rồi xét.' : '') + '</p>';
      if (h.the) r += '<p>Đây là <b>hào Thế</b>, chỉ người hỏi.</p>'; if (h.ung) r += '<p>Đây là <b>hào Ứng</b>, chỉ người kia hoặc việc bên ngoài.</p>';
      if (h.bien) r += '<p><b>Hào động</b>, biến ra ' + K.THAN[h.bien.than] + ' ' + canChi2(h.bien) + ' ' + K.HANH[h.bien.hanh] + (h.bien.dau.length ? ': ' + h.bien.dau.join(', ') : '') + '.' + (h.bien.khong ? ' Hào biến gặp tuần không.' : '') + '</p>';
      if (h.phuc) r += '<p><b>Phục thần:</b> ' + K.THAN[h.phuc.than] + ' ' + canChi2(h.phuc) + ' ' + K.HANH[h.phuc.hanh] + ' nấp dưới hào này. Quẻ thiếu mặt ' + K.THAN[h.phuc.than] + ' nên phải tìm ở đây.</p>';
      return [tenHao(h.i).replace('h', 'H') + ', ' + t, r];
    });
    function canChi2(n) { return CAN[n.can] + ' ' + CHI[n.chi]; }
    function phepL() { return 'nạp giáp theo Kinh Phòng, lục thân theo hành của cung, lục thú theo can ngày, nguyệt kiến theo tiết khí giờ Việt Nam, ngày mới bắt đầu từ ' + (ranh === 'gioTy' ? '23 giờ' : '0 giờ') + '.'; }
    function moHo(x) { if (x.du.kieu === 'mai') { mo('mai-hoa'); moMai(x); } else { mo('luc-hao'); moLuc(x); } }

    /* ---------- Lục Hào ---------- */
    function trangLuc(o) {
      var dem = [], cach = 'xu', viecDS = K.DUNG.map(function (x, i) { return [i, x[0]]; });
      o.innerHTML = noi('ngay-thuong', '<p>Nghĩ một việc cho rõ rồi hãy gieo. Một việc hỏi một lần thôi, hỏi đi hỏi lại thì quẻ cũng mệt.</p>') + '<div class="ml-so-luu" hidden></div><details class="ml-khai" open><summary>Gieo quẻ</summary><form class="mau">' +
        '<label class="rong">Việc muốn hỏi<input name="hoi" maxlength="160" autocomplete="off" placeholder="Ví dụ: tháng tới có nên đổi chỗ làm không"></label><label class="rong">Thuộc loại việc<select name="viec">' + chon(viecDS, S.viec) + '</select></label>' + khaiLuc('g') +
        '<fieldset class="rong gq-cach"><legend>Cách lấy quẻ</legend>' + nhan([['xu', 'Tung đồng xu ở đây'], ['tay', 'Nhập quẻ tự gieo'], ['ten', 'Chọn theo tên quẻ'], ['gio', 'Lấy theo giờ']], function (x) { return '<label class="tich"><input type="radio" name="cach" value="' + x[0] + '"' + (x[0] === 'xu' ? ' checked' : '') + '> ' + x[1] + '</label>'; }) + '</fieldset><div class="rong gq-cho"></div><p class="loi-nhap rong" role="alert" hidden></p></form></details><div class="ml-kq"></div><div class="ml-duoi"></div>';
      var f = $('form', o), cho = $('.gq-cho', o), kq = $('.ml-kq', o), loi = $('.loi-nhap', o), khai = $('.ml-khai', o); dienLuc(f, 'g', gioNay(), ranh);
      function lap(ds) {
        var t = docLuc(f, 'g'); loi.hidden = !!t; if (!t) { loi.textContent = 'Bạn xem lại ngày giờ gieo ở trên.'; return; }
        ranh = f.gr.value; nho('gieo-que.ranh', ranh); S.ds = ds; S.luc = t; S.viec = so(f.viec.value); S.hoi = f.hoi.value.trim(); S.ghi = ''; S.ten = ''; S.mau = false; M.boLink(); tinhL(); ve(); khai.open = false; emCuon(kq);
      }
      function veCho() {
        cach = f.cach.value; loi.hidden = true;
        if (cach === 'xu') {
          dem = []; cho.innerHTML = '<div class="gq-san"><div class="gq-xu" aria-hidden="true"><i></i><i></i><i></i></div><div class="gq-dang"></div><p role="status">Tung sáu lần, hào dưới cùng có trước.</p><div class="hang">' + nut + ' chinh" data-tung>Tung lần 1</button>' + nut + '" data-het>Tung đủ sáu lần</button></div></div>';
          var bao = $('[role=status]', cho), xu = $$('.gq-xu i', cho), b = $('[data-tung]', cho);
          var tung = function () { var r = crypto.getRandomValues(new Uint8Array(3)), s = 0; xu.forEach(function (x, i) { var n = r[i] & 1; s += n ? 3 : 2; x.className = n ? 'ngua' : 'sap'; void x.offsetWidth; x.classList.add('gq-lat'); }); dem.push(s); };
          var hien = function () { var q = K.tuXu(dem); $('.gq-dang', cho).innerHTML = hinhQue(q.H.concat(), q.dong, 100); bao.textContent = dem.length ? 'Lần ' + dem.length + ': ' + TEN_XU[dem[dem.length - 1]].join(', ') + '.' : 'Tung sáu lần, hào dưới cùng có trước.'; b.textContent = dem.length < 6 ? 'Tung lần ' + (dem.length + 1) : 'Xem quẻ'; };
          $('.gq-dang', cho).innerHTML = hinhQue([], [], 100).replace(/height="100"/, 'height="100"');
          b.onclick = function () { if (dem.length === 6) { lap(dem.slice()); veCho(); return; } if (!dem.length) dienLuc(f, 'g', docLuc(f, 'g') || gioNay(), f.gr.value); tung(); hien(); };
          $('[data-het]', cho).onclick = function () { while (dem.length < 6) tung(); hien(); };
          return;
        }
        if (cach === 'tay') cho.innerHTML = '<p class="mo">Mặt ngửa tính 3, mặt sấp tính 2. Quen cách tính ngược lại thì bạn đổi sấp thành ngửa giúp tôi.</p><div class="mau gq-tay">' + nhan([5, 4, 3, 2, 1, 0], function (i) { return '<label>' + tenHao(i).replace('h', 'H') + (i ? '' : ' (tung đầu)') + '<select name="x' + i + '">' + chon([7, 8, 9, 6].map(function (n) { return [n, TEN_XU[n][0] + ': ' + TEN_XU[n][1]]; }), S.mau ? 7 : S.ds[i]) + '</select></label>'; }) + '</div>';
        if (cach === 'ten') cho.innerHTML = '<label>Quẻ chính<select name="que">' + chon(QUE.map(function (x) { return [x.q.so, x.q.so + '. ' + x.q.du]; }), S.mau ? 1 : S.L.que.so) + '</select></label><fieldset class="gq-cach"><legend>Hào động</legend>' + nhan([0, 1, 2, 3, 4, 5], function (i) { return '<label class="tich"><input type="checkbox" name="d' + i + '"' + (!S.mau && S.L.hao[i].dong ? ' checked' : '') + '> ' + tenHao(i).slice(4) + '</label>'; }) + '</fieldset>';
        if (cach === 'gio') cho.innerHTML = '<p>Lấy số của năm, tháng, ngày âm và giờ rồi chia cho 8, cho 6, như phép Mai Hoa. Quẻ ra một hào động.</p>';
        cho.insertAdjacentHTML('beforeend', '<div class="hang">' + nut + ' chinh" data-lap>Lập quẻ</button></div>');
        $('[data-lap]', cho).onclick = function () {
          var ds; if (cach === 'tay') ds = [0, 1, 2, 3, 4, 5].map(function (i) { return so(f['x' + i].value); });
          else { var H, dg; if (cach === 'ten') { H = QUE[so(f.que.value) - 1].H; dg = [0, 1, 2, 3, 4, 5].filter(function (i) { return f['d' + i].checked; }); } else { var t = docLuc(f, 'g'); if (!t) { lap([]); return; } var u = lucGieo(t, f.gr.value), m = K.theoGio(u.am, u.chiGio); H = K.haoCua(m.t, m.h); dg = [m.dong - 1]; } ds = H.map(function (x, i) { var d_ = dg.indexOf(i) >= 0; return x ? (d_ ? 9 : 7) : (d_ ? 6 : 8); }); }
          lap(ds);
        };
      }
      f.onsubmit = function (e) { e.preventDefault(); }; $$('[name=cach]', f).forEach(function (r) { r.onchange = veCho; }); veCho();
      f.viec.onchange = function () { if (S.mau || !khai.open) { S.viec = so(f.viec.value); tinhL(); ve(); } };
      moLuc = function (x) { var u = x.du; S.ds = u.ds; S.luc = u.luc; S.viec = u.viec; S.hoi = u.hoi || ''; S.ghi = u.ghi || ''; S.ten = x.ten; S.mau = false; if (u.ranh) ranh = u.ranh; dienLuc(f, 'g', S.luc, ranh); f.hoi.value = S.hoi; f.viec.value = S.viec; tinhL(); khai.open = false; ve(); if (!x.im) { M.boLink(); emCuon(kq); } };
      function moSo() { SO.ve($('.ml-so-luu', o), moHo, 'Quẻ đã lưu'); }
      function ve() {
        kq.innerHTML = '<div class="ml-dau-kq"><p class="ml-ten-kq">' + (S.mau ? '<span class="ml-chip ml-mau">Quẻ mẫu</span> ' : '') + '<b>' + (S.hoi ? sach(S.hoi) : S.ten ? sach(S.ten) : K.DUNG[S.viec][0]) + '</b></p></div>' + banLuc() + docLuc_();
        $('[data-viec]', kq).onchange = function () { S.viec = so(this.value); f.viec.value = S.viec; tinhL(); ve(); var z = $('[data-viec]', kq); z.focus({ preventScroll: true }); };
        hangNut($('.ml-duoi', o), { so: SO, goiY: S.ten ? S.ten : S.hoi ? S.hoi.slice(0, 50) : S.L.que.ten + ' ' + hai(S.luc.d) + '-' + hai(S.luc.m) + '-' + S.luc.y, du: function () { return { kieu: 'luc', ds: S.ds, luc: S.luc, viec: S.viec, hoi: S.hoi, ranh: ranh, ghi: S.ghi }; }, ghi: function (x) { S.ghi = x; }, sau: moSo, tep: function () { return 'que-luc-hao.png'; }, link: { loi: 'Link mở lại đúng quẻ này. Link có ghi sáu hào, lúc gieo và loại việc. Câu hỏi của bạn thì không ghi.', duoi: function () { return XN.lk.vietQue({ kieu: 'luc', ds: S.ds, luc: S.luc, viec: S.viec, ranh: ranh }); } }, chu: chuL, anh: anhL, giay: function () { return '<h2>' + (S.hoi ? sach(S.hoi) : 'Quẻ Lục Hào') + '</h2>' + banLuc(1) + docLuc_(1) + '<p>Lập tại www.lichxua.com. Tri thức truyền thống, để tham khảo.</p>'; }, phep: phepL });
      }
      moSo(); ve();
    }
    function banLuc(giay) {
      var L = S.L, dg = L.hao.filter(function (h) { return h.dong; }).map(function (h) { return h.i; }), T_ = giay ? 'div' : 'button';
      return '<p>' + chuLuc(S.u) + '. <b>Tuần không:</b> ' + L.khong.map(function (c) { return CHI[c]; }).join(', ') + '.</p><div class="gq-hai"><div>' + hinhQue(L.H, dg, 66, L.que.du) + '<p><b>' + L.que.du + '</b><small>Quẻ chính, số ' + L.que.so + ', cung ' + L.tenCung + ' ' + K.HANH[L.hanhCung] + ', ' + L.doi + (L.lucXung ? ', lục xung' : '') + (L.lucHop ? ', lục hợp' : '') + '</small></p></div>' + (L.bien ? '<div>' + hinhQue(L.B, [], 66, L.bien.du) + '<p><b>' + L.bien.du + '</b><small>Quẻ biến, số ' + L.bien.so + '</small></p></div>' : '<div class="gq-tinh"><p><b>Quẻ tĩnh</b><small>Không hào nào động, xét quẻ chính và ngày tháng.</small></p></div>') + '</div>' +
        '<div class="gq-ban"><div class="gq-dong gq-dau" aria-hidden="true"><span>Lục thú</span><span>Quẻ chính</span><span></span><span>Quẻ biến</span></div>' + nhan(L.hao.slice().reverse(), function (h) {
          var dt = S.D.dung.hao.indexOf(h.i) >= 0, dp = S.D.dung.phuc.indexOf(h.i) >= 0;
          return '<' + T_ + (giay ? '' : ' type="button" data-g="hao:' + h.i + '"') + ' class="gq-dong' + (dt ? ' gq-dung' : '') + '"><span class="gq-thu">' + K.THU[h.thu] + '</span><span class="gq-nap"><b>' + K.THAN[h.than] + '</b> <span style="color:' + Q_MAU[h.hanh] + '">' + canChi2(h) + ' ' + K.HANH[h.hanh] + '</span>' + (h.khong ? ' <small>không</small>' : '') + (h.phuc ? '<small class="gq-phuc' + (dp ? ' gq-dung' : '') + '">Phục: ' + K.THAN[h.phuc.than] + ' ' + canChi2(h.phuc) + '</small>' : '') + '</span><span class="gq-vach' + (h.dong ? ' gq-dg' : '') + '">' + (h.duong ? '<i></i>' : '<i></i><i></i>') + '<em>' + (h.the ? 'Thế' : h.ung ? 'Ứng' : '') + (h.dong ? (h.duong ? ' ○' : ' ×') : '') + '</em></span><span class="gq-nap">' + (h.bien ? '<b>' + K.THAN[h.bien.than] + '</b> <span style="color:' + Q_MAU[h.bien.hanh] + '">' + canChi2(h.bien) + ' ' + K.HANH[h.bien.hanh] + '</span>' : '') + '</span></' + T_ + '>';
        }) + '</div>' + (giay ? '' : '<p class="mo">Bấm vào hào nào, ông Đồ đọc hào ấy. Dòng nền vàng là dụng thần của việc bạn hỏi. Dấu ○ là dương động, × là âm động.</p>');
    }
    /* Xét sức của dụng thần theo tháng, ngày, hào động */
    function xetDung() {
      var L = S.L, D = S.D, th = [], tr = [], ds = D.dung.hao, h = ds.map(function (i) { return L.hao[i]; }).sort(function (a, b) { return (b.dong - a.dong) || (a.mua - b.mua); })[0], phuc = false;
      if (!h && D.dung.phuc.length) { phuc = true; h = Object.assign({ dau: [], mua: K.vuong(L.hao[D.dung.phuc[0]].phuc.hanh, L.luc.thang % 12), i: D.dung.phuc[0] }, L.hao[D.dung.phuc[0]].phuc); tr.push('dụng thần không hiện trong quẻ, phải tìm ở phục thần'); }
      if (h) {
        (h.mua < 2 ? th : tr).push('đang ' + K.MUA[h.mua] + ' trong tháng ' + CHI[L.luc.thang % 12]);
        h.dau.forEach(function (x) { (/phá|mộ|ngày xung/.test(x) ? tr : th).push(x); }); if (h.khong) tr.push('gặp tuần không');
        if (h.bien) h.bien.dau.forEach(function (x) { (/thoái|khắc|mộ|tuyệt|phá|phục ngâm|phản ngâm/.test(x) ? tr : th).push(x); });
        var hn = K.H_CHI[L.luc.ngay % 12], dd = mod(h.hanh - hn, 5); if (dd === 1) th.push('được ngày ' + CHI[L.luc.ngay % 12] + ' sinh'); if (dd === 2) tr.push('bị ngày ' + CHI[L.luc.ngay % 12] + ' khắc');
      }
      if (D.nguyen.hao.some(function (i) { return L.hao[i].dong; })) th.push('nguyên thần ' + K.THAN[D.nguyen.than] + ' động, có chỗ nâng đỡ');
      if (D.ky.hao.some(function (i) { return L.hao[i].dong; })) tr.push('kỵ thần ' + K.THAN[D.ky.than] + ' động, có chỗ cản');
      return { h: h, phuc: phuc, thuan: th, tro: tr };
    }
    function docLuc_(giay) {
      var L = S.L, D = S.D, x = xetDung(), n = x.thuan.length - x.tro.length, y = yQue(L.que.so), yb = L.bien ? yQue(L.bien.so) : null, vt = function (k) { return K.THAN[k.than] + (k.hao.length ? ' ở ' + k.hao.map(function (i) { return tenHao(i); }).join(', ') : k.phuc.length ? ', nấp dưới ' + k.phuc.map(function (i) { return tenHao(i); }).join(', ') : ', không có trong quẻ'); };
      return (giay ? '' : '<label class="gq-viec">Xét dụng thần cho việc<select data-viec>' + chon(K.DUNG.map(function (z, i) { return [i, z[0]]; }), S.viec) + '</select></label>') + '<h3>Đọc theo thứ tự</h3>' + hang([['Ý quẻ chính', y[0] + ' ' + y[1]]].concat(yb ? [['Ý quẻ biến', yb[0]]] : [], [['Dụng thần', vt(D.dung) + '.'], ['Nguyên thần', vt(D.nguyen) + '. Sinh cho dụng thần.'], ['Kỵ thần', vt(D.ky) + '. Khắc dụng thần.'], ['Mặt thuận', x.thuan.length ? x.thuan.join('; ') + '.' : 'Chưa thấy rõ.'], ['Mặt trở', x.tro.length ? x.tro.join('; ') + '.' : 'Không có dấu hiệu đáng ngại.'], ['Gọn lại', n >= 2 ? 'Mặt thuận nhiều hơn. Việc có đà, cứ chuẩn bị cho kỹ.' : n >= 0 ? 'Hai mặt gần ngang nhau. Đi chậm, làm được phần nào chắc phần ấy.' : 'Mặt trở đang nhiều hơn. Nên đợi thêm hoặc đổi cách làm, đừng vội dồn hết vào.']])) + (L.lucXung ? '<p>Quẻ lục xung: việc hay tan hay đổi, việc cũ nên xét lại.</p>' : '') + (L.lucHop ? '<p>Quẻ lục hợp: việc hay níu lại, được bền nhưng chậm.</p>' : '') + '<p class="mo">Phần này chỉ đếm dấu hiệu theo sách, chưa thay được người luận. Việc sức khoẻ, pháp lý, tiền lớn thì hỏi người có chuyên môn.</p>';
    }
    function chuL() { var L = S.L; return (S.hoi ? 'Việc hỏi: ' + S.hoi + '\n' : '') + 'Quẻ ' + L.que.du + (L.bien ? ' biến ' + L.bien.du : ' (tĩnh)') + '\nGieo lúc ' + hai(S.luc.h) + ':' + hai(S.luc.p || 0) + ' ngày ' + ngan(S.luc) + '. ' + chuLuc(S.u) + '. Tuần không ' + L.khong.map(function (c) { return CHI[c]; }).join(', ') + '\nCung ' + L.tenCung + ' ' + K.HANH[L.hanhCung] + ', ' + L.doi + '\n' + L.hao.slice().reverse().map(function (h) { return K.THU[h.thu] + ' | ' + K.THAN[h.than] + ' ' + canChi2(h) + ' ' + K.HANH[h.hanh] + ' | ' + (h.duong ? '———' : '— —') + (h.the ? ' Thế' : h.ung ? ' Ứng' : '') + (h.dong ? (h.duong ? ' ○' : ' ×') : '') + (h.bien ? ' | ' + K.THAN[h.bien.than] + ' ' + canChi2(h.bien) + ' ' + K.HANH[h.bien.hanh] : '') + (h.phuc ? ' | phục ' + K.THAN[h.phuc.than] + ' ' + canChi2(h.phuc) : ''); }).join('\n') + '\nPhép tính: ' + phepL() + '\nLập tại www.lichxua.com'; }
    function vach(x, a, b, w, duong, mau) { x.fillStyle = mau || '#1b1a18'; if (duong) x.fillRect(a, b, w, 22); else { x.fillRect(a, b, w * .43, 22); x.fillRect(a + w * .57, b, w * .43, 22); } }
    function anhL() {
      return choChu().then(function () {
        var L = S.L, W = 1200, v = giayVe(W, 1500), x = v.x, y = 330; v.chu(S.hoi || 'Quẻ Lục Hào', 90, 130, 50, '#b3261a', 'left', W - 180); v.chu(L.que.du + (L.bien ? ' biến ' + L.bien.du : ''), 90, 195, 42, '#1b1a18', 'left', W - 180); v.chu(chuLuc(S.u), 90, 245, 26, '#403d37', 'left', W - 180, 600, BV); v.chu('Tuần không ' + L.khong.map(function (c) { return CHI[c]; }).join(', ') + '. Cung ' + L.tenCung + ' ' + K.HANH[L.hanhCung] + ', ' + L.doi, 90, 285, 26, '#403d37', 'left', W - 180, 600, BV);
        L.hao.slice().reverse().forEach(function (h) {
          if (S.D.dung.hao.indexOf(h.i) >= 0) { x.fillStyle = '#fcefc4'; x.fillRect(80, y, W - 160, 128); } x.fillStyle = '#1b1a18'; x.fillRect(80, y, W - 160, 3);
          v.chu(K.THU[h.thu], 100, y + 74, 24, '#625e55', 'left', 130, 600, BV); v.chu(K.THAN[h.than], 240, y + 56, 32, '#1b1a18'); v.chu(canChi2(h) + ' ' + K.HANH[h.hanh] + (h.khong ? ' (không)' : ''), 240, y + 94, 26, Q_MAU[h.hanh], 'left', 270, 700, BV);
          vach(x, 540, y + 40, 200, h.duong, h.dong ? '#b3261a' : 0); v.chu((h.the ? 'Thế' : h.ung ? 'Ứng' : '') + (h.dong ? (h.duong ? ' ○' : ' ×') : ''), 640, y + 104, 26, '#b3261a', 'center', 0, 700, BV);
          if (h.bien) { v.chu(K.THAN[h.bien.than], 800, y + 56, 32, '#1b1a18'); v.chu(canChi2(h.bien) + ' ' + K.HANH[h.bien.hanh], 800, y + 94, 26, Q_MAU[h.bien.hanh], 'left', 300, 700, BV); } else if (h.phuc) v.chu('Phục: ' + K.THAN[h.phuc.than] + ' ' + canChi2(h.phuc), 800, y + 76, 24, '#625e55', 'left', 300, 600, BV); y += 131;
        });
        y = v.doan(yQue(L.que.so).join(' '), 90, y + 60, 30, W - 180, 44); v.chu('www.lichxua.com', W / 2, 1420, 34, '#1b1a18', 'center'); return v.c;
      });
    }

    /* ---------- Mai Hoa ---------- */
    function trangMai(o) {
      o.innerHTML = noi('cham-cay', '<p>Tương truyền Thiệu Ung thấy hai con sẻ tranh cành mai mà lập ra phép này. Thấy giờ, thấy số là thành quẻ.</p>') + '<div class="ml-so-luu" hidden></div><details class="ml-khai" open><summary>Lấy quẻ</summary><form class="mau"><label class="rong">Việc muốn hỏi<input name="hoi" maxlength="160" autocomplete="off"></label><label class="rong">Cách lấy quẻ<select name="cach">' + chon([['gio', 'Theo năm, tháng, ngày, giờ'], ['so', 'Theo hai hoặc ba con số'], ['tay', 'Tự chọn hai quẻ và hào động']], 'gio') + '</select></label>' + khaiLuc('g') + '<div class="rong gq-cho"></div><div class="hang rong">' + nut + ' chinh" data-lap>Lập quẻ</button></div><p class="loi-nhap rong" role="alert" hidden></p></form></details><div class="ml-kq"></div><div class="ml-duoi"></div>';
      var f = $('form', o), cho = $('.gq-cho', o), kq = $('.ml-kq', o), loi = $('.loi-nhap', o), khai = $('.ml-khai', o), DS8 = [1, 2, 3, 4, 5, 6, 7, 8].map(function (i) { return [i, i + '. ' + CG.QUAI_Y[i][0] + ', ' + CG.QUAI_Y[i][1]]; }); $('[data-lap]', o).type = 'submit'; dienLuc(f, 'g', gioNay(), ranh);
      function veCho() { var c = f.cach.value; cho.innerHTML = c === 'so' ? '<label>Các con số, cách nhau bằng dấu cách<input name="so" inputmode="text" autocomplete="off" placeholder="Ví dụ: 27 14, hoặc 27 14 9"></label><p class="mo">Số đầu là quẻ trên, số sau là quẻ dưới. Có số thứ ba thì lấy hào động từ số ấy, không có thì cộng hai số với giờ.</p>' : c === 'tay' ? '<div class="mau"><label>Quẻ trên<select name="t">' + chon(DS8, A.t) + '</select></label><label>Quẻ dưới<select name="h">' + chon(DS8, A.h) + '</select></label><label>Hào động<select name="dong">' + chon([1, 2, 3, 4, 5, 6].map(function (i) { return [i, tenHao(i - 1)]; }), A.dong) + '</select></label></div>' : ''; }
      f.cach.onchange = veCho; veCho();
      function tinh() { A.u = lucGieo(A.luc, ranh); A.M = K.maiHoa(A.t, A.h, A.dong, A.u.thang % 12); }
      f.onsubmit = function (e) {
        e.preventDefault(); var t = docLuc(f, 'g'), c = f.cach.value, r = null; if (t) { ranh = f.gr.value; nho('gieo-que.ranh', ranh); var u = lucGieo(t, ranh); if (c === 'gio') r = K.theoGio(u.am, u.chiGio); else if (c === 'tay') r = { t: so(f.t.value), h: so(f.h.value), dong: so(f.dong.value) }; else { var ds = (f.so.value.match(/\d{1,12}/g) || []).map(Number).filter(function (n) { return n > 0; }).slice(0, 3); if (ds.length > 1) { r = K.theoSo(ds, u.chiGio); A.so = ds.join(' '); } } }
        loi.hidden = !!r; if (!r) { loi.textContent = t ? 'Bạn gõ ít nhất hai con số lớn hơn 0.' : 'Bạn xem lại ngày giờ ở trên.'; return; }
        A.t = r.t; A.h = r.h; A.dong = r.dong; A.giai = r.giai; A.cach = c; A.luc = t; A.hoi = f.hoi.value.trim(); A.ghi = ''; A.ten = ''; A.mau = false; M.boLink(); tinh(); ve(); khai.open = false; emCuon(kq);
      };
      moMai = function (x) { var u = x.du; A = { t: u.t, h: u.h, dong: u.dong, cach: u.cach, so: u.so || '', luc: u.luc, hoi: u.hoi || '', ghi: u.ghi || '', ten: x.ten, mau: false }; if (u.ranh) ranh = u.ranh; dienLuc(f, 'g', A.luc, ranh); f.hoi.value = A.hoi; f.cach.value = 'tay'; veCho(); tinh(); if (A.cach === 'gio') A.giai = K.theoGio(A.u.am, A.u.chiGio).giai; ve(); khai.open = false; if (!x.im) { M.boLink(); emCuon(kq); } };
      function moSo() { SO.ve($('.ml-so-luu', o), moHo, 'Quẻ đã lưu'); }
      function ban(giay) {
        var m = A.M, T_ = giay ? 'div' : 'button', o_ = function (nhan_, H, q, dg, chu_) { return '<' + T_ + (giay ? '' : ' type="button" data-g="que:' + q.so + '"') + ' class="gq-la"><small>' + nhan_ + '</small>' + hinhQue(H, dg, 90, q.du) + '<b>' + q.du + '</b><small>' + chu_ + '</small></' + T_ + '>'; };
        return '<p>' + chuLuc(A.u) + '. Âm lịch ' + A.u.am.d + '/' + A.u.am.m + (A.u.am.nhuan ? ' nhuận' : '') + '/' + A.u.am.y + '.</p><div class="gq-ba">' + o_('Quẻ chính, lúc đầu', m.H, m.chu, [m.dong - 1], 'số ' + m.chu.so) + o_('Quẻ hỗ, ở giữa', m.Ho, m.ho, [], 'số ' + m.ho.so) + o_('Quẻ biến, về sau', m.B, m.bien, [], 'số ' + m.bien.so) + '</div>' + (A.giai ? '<p class="mo">Cách ra số: ' + A.giai.join('; ') + '. Chia hết thì lấy 8, hoặc 6 với hào động.</p>' : '');
      }
      function doc() {
        var m = A.M, q = function (s) { return 'quẻ ' + K.DON[s][0] + ' (' + CG.QUAI_Y[s][1] + ', hành ' + K.DON[s][3] + ')'; }, d_ = function (r) { return '<b>' + r[0] + '</b>, ' + r[1]; }, diem = m.quanHe[2] * 2 + m.hoTren[2] * .5 + m.hoDuoi[2] * .5 + m.quanHeBien[2] + (m.mua && /vượng|tướng/i.test(m.mua) ? 1 : 0);
        return '<h3>Thể và dụng</h3>' + hang([['Thể (người hỏi)', q(m.the) + ', nằm ' + (m.theDuoi ? 'dưới' : 'trên') + '. Trong tháng này đang ' + m.mua + '.'], ['Dụng (việc hỏi)', q(m.dung) + ', có ' + tenHao(m.dong - 1) + ' động.'], ['Lúc đầu', d_(m.quanHe)], ['Ở giữa', d_(m.hoTren) + '; ' + d_(m.hoDuoi)], ['Về sau', d_(m.quanHeBien)], ['Gọn lại', diem >= 3 ? 'Phần nâng đỡ nhiều hơn, việc có đà.' : diem >= -1 ? 'Được có mất có, nên liệu sức mà làm.' : 'Phần hao và cản nhiều hơn, nên đợi hoặc làm nhỏ thôi.']]) + '<h3>Ý ba quẻ</h3>' + hang([[m.chu.ten, yQue(m.chu.so).join(' ')], [m.ho.ten, yQue(m.ho.so)[0]], [m.bien.ten, yQue(m.bien.so).join(' ')]]);
      }
      function phep() { return { gio: 'số năm, tháng, ngày âm lịch và giờ, chia 8 lấy quẻ, chia 6 lấy hào động', so: A.so ? 'lấy từ các số ' + A.so : 'lấy từ các con số người gieo đưa ra', tay: 'người xem tự chọn quẻ' }[A.cach] + '; số quẻ theo Tiên Thiên; ngày mới bắt đầu từ ' + (ranh === 'gioTy' ? '23 giờ' : '0 giờ') + '.'; }
      function chu() { var m = A.M; return (A.hoi ? 'Việc hỏi: ' + A.hoi + '\n' : '') + 'Mai Hoa, lúc ' + hai(A.luc.h) + ':' + hai(A.luc.p || 0) + ' ngày ' + ngan(A.luc) + '\nQuẻ chính: ' + m.chu.du + ', động ' + tenHao(m.dong - 1) + '\nQuẻ hỗ: ' + m.ho.du + '\nQuẻ biến: ' + m.bien.du + '\nThể ' + K.DON[m.the][0] + ' ' + K.DON[m.the][3] + ', dụng ' + K.DON[m.dung][0] + ' ' + K.DON[m.dung][3] + ': ' + m.quanHe[0] + ' (' + m.quanHe[1] + ')\nPhép tính: ' + phep() + '\nLập tại www.lichxua.com'; }
      function anh() {
        return choChu().then(function () {
          var m = A.M, W = 1200, v = giayVe(W, 1200), x = v.x; v.chu(A.hoi || 'Quẻ Mai Hoa', 90, 140, 54, '#b3261a', 'left', W - 180); v.chu(chuLuc(A.u), 90, 195, 26, '#403d37', 'left', W - 180, 600, BV);
          [['Quẻ chính', m.H, m.chu, m.dong - 1], ['Quẻ hỗ', m.Ho, m.ho, -1], ['Quẻ biến', m.B, m.bien, -1]].forEach(function (k, i) { var a = 90 + i * 350; v.chu(k[0], a + 160, 280, 32, '#625e55', 'center', 0, 700, BV); for (var j = 0; j < 6; j++) vach(x, a + 40, 320 + (5 - j) * 44, 240, k[1][j], j === k[3] ? '#b3261a' : 0); v.chu(k[2].du, a + 160, 640, 34, '#1b1a18', 'center', 330); });
          var y = 730; [['Thể', K.DON[m.the][0] + ', ' + K.DON[m.the][3]], ['Dụng', K.DON[m.dung][0] + ', ' + K.DON[m.dung][3]], ['Quan hệ', m.quanHe[0] + ', ' + m.quanHe[1]], ['Về sau', m.quanHeBien[0] + ', ' + m.quanHeBien[1]]].forEach(function (r) { v.chu(r[0], 90, y, 32, '#b3261a'); v.chu(r[1], 290, y, 30, '#1b1a18', 'left', 820, 600, BV); y += 54; }); v.doan(yQue(m.chu.so).join(' '), 90, y + 20, 30, W - 180, 44); v.chu('www.lichxua.com', W / 2, 1125, 34, '#1b1a18', 'center'); return v.c;
        });
      }
      function ve() {
        kq.innerHTML = '<div class="ml-dau-kq"><p class="ml-ten-kq">' + (A.mau ? '<span class="ml-chip ml-mau">Quẻ của giờ này</span> ' : '') + '<b>' + (A.hoi ? sach(A.hoi) : A.M.chu.du) + '</b></p></div>' + ban() + doc();
        hangNut($('.ml-duoi', o), { so: SO, goiY: A.ten ? A.ten : A.hoi ? A.hoi.slice(0, 50) : 'Mai Hoa ' + A.M.chu.ten + ' ' + hai(A.luc.d) + '-' + hai(A.luc.m) + '-' + A.luc.y, du: function () { return { kieu: 'mai', t: A.t, h: A.h, dong: A.dong, cach: A.cach, so: A.so, luc: A.luc, hoi: A.hoi, ranh: ranh, ghi: A.ghi }; }, ghi: function (x) { A.ghi = x; }, sau: moSo, tep: function () { return 'que-mai-hoa.png'; }, link: { loi: 'Link mở lại đúng quẻ này. Link có ghi quẻ, hào động và lúc gieo. Câu hỏi và các con số bạn đưa ra thì không ghi.', duoi: function () { return XN.lk.vietQue({ kieu: 'mai', t: A.t, h: A.h, dong: A.dong, cach: A.cach, luc: A.luc, ranh: ranh }); } }, chu: chu, anh: anh, giay: function () { return '<h2>' + (A.hoi ? sach(A.hoi) : 'Quẻ Mai Hoa') + '</h2>' + ban(1) + doc() + '<p>Lập tại www.lichxua.com. Tri thức truyền thống, để tham khảo.</p>'; }, phep: phep });
      }
      A.luc = gioNay(); var u0 = lucGieo(A.luc, ranh); Object.assign(A, K.theoGio(u0.am, u0.chiGio)); tinh(); ve(); moSo();
    }

    /* ---------- 64 quẻ và sổ tra ---------- */
    function trang64(o) {
      o.innerHTML = noi('chep-sach', '<p>Hàng ngang là quẻ trên, hàng dọc là quẻ dưới. Bấm ô nào tôi đọc ý quẻ ấy.</p>') + '<div class="gq-64"><span></span>' + nhan([1, 2, 3, 4, 5, 6, 7, 8], function (t) { return '<button type="button" class="gq-quai" data-g="quai:' + t + '">' + CG.QUAI_Y[t][0] + '</button>'; }) + nhan([1, 2, 3, 4, 5, 6, 7, 8], function (h) { return '<button type="button" class="gq-quai" data-g="quai:' + h + '">' + CG.QUAI_Y[h][0] + '</button>' + nhan([1, 2, 3, 4, 5, 6, 7, 8], function (t) { var H = K.haoCua(t, h), q = K.ten(H); return '<button type="button" class="gq-o" data-g="que:' + q.so + '" aria-label="' + q.so + '. ' + q.du + '">' + hinhQue(H, [], 30) + '<span>' + q.ten + '</span></button>'; }); }) + '</div>';
    }
    function trangTra(o) {
      M.soTra(o, [['Sáu mươi tư quẻ', bang(['Số', 'Quẻ', 'Ý', 'Nên làm'], QUE.map(function (x) { var y = yQue(x.q.so); return [x.q.so, '<b>' + x.q.du + '</b>', y[0], y[1]]; }))], ['Tám quẻ đơn', bang(['Số', 'Quẻ', 'Tượng', 'Người', 'Hành', 'Tính'], [1, 2, 3, 4, 5, 6, 7, 8].map(function (i) { var q = CG.QUAI_Y[i]; return [i, '<b>' + q[0] + '</b>', q[1], q[2], q[3], q[4]]; }))], ['Lục thân, chọn dụng thần', bang(['Lục thân', 'Chỉ ai, việc gì'], K.THAN.map(function (t) { return ['<b>' + t + '</b>', CG.THAN_KD[t]]; }))], ['Lục thú', bang(['Lục thú', 'Tính'], K.THU.map(function (t) { return ['<b>' + t + '</b>', CG.THU_Y[t]]; })) + '<p class="mo">Khởi từ hào Sơ theo can ngày: Giáp Ất Thanh Long, Bính Đinh Chu Tước, Mậu Câu Trần, Kỷ Đằng Xà, Canh Tân Bạch Hổ, Nhâm Quý Huyền Vũ.</p>'],
        ['Nạp giáp tám quẻ thuần', bang(['Quẻ', 'Sơ', 'Nhị', 'Tam', 'Tứ', 'Ngũ', 'Thượng'], [1, 2, 3, 4, 5, 6, 7, 8].map(function (i) { return ['<b>' + K.DON[i][0] + '</b>'].concat(K.nap(K.haoCua(i, i)).map(function (n) { return CAN[n.can] + ' ' + CHI[n.chi]; })); }))], ['Tám cung và quẻ thuộc cung', bang(['Cung'].concat(K.DOI), [1, 2, 3, 4, 5, 6, 7, 8].map(function (c) { return ['<b>' + K.DON[c][0] + '</b>'].concat(K.DOI.map(function (_, d_) { return QUE.filter(function (x) { var y = K.cungCua(x.H); return y.cung === c && y.doi === d_; })[0].q.ten; })); }))]], '<p>Quên tên quẻ thì gõ vài chữ, tôi lật sổ cho.</p>');
    }
    mo = nganKeo(g, [['luc-hao', 'Lục Hào', trangLuc, 'rua-ran'], ['mai-hoa', 'Mai Hoa', trangMai, 'canh-mai'], ['64-que', '64 quẻ', trang64, 'ban-tinh'], ['tra', 'Sổ tra', trangTra, 'but-nghien']]);
    if (goc) moHo({ ten: '', im: true, du: goc });
  };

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
})();
