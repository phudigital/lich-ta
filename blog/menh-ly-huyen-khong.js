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
