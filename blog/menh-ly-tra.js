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
