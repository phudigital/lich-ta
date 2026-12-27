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

