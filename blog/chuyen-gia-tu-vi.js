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

