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
    function diaChi() { return link ? location.href.split(/[?#]/)[0] + link(f) : location.href.split('#')[0]; }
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
    $('[data-lk]', g).onclick = function () { if (!dich) return; chep(this, location.href.split(/[?#]/)[0] + '?ten=' + encodeURIComponent(ten) + '&luc=' + [dich.getDate(), dich.getMonth() + 1, dich.getFullYear(), dich.getHours(), dich.getMinutes()].join('-')); };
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
    $('[data-lk]', g).onclick = function () { chep(this, location.href.split(/[?#]/)[0] + '?ds=' + encodeURIComponent(doc().join('|'))); }; ve();
  }

  var DO_CUNG = { mam: [['12 chén chè nhỏ, 1 tô chè lớn', 1], ['12 đĩa xôi nhỏ, 1 đĩa xôi lớn', 1], ['Gà luộc hoặc thịt luộc', 0], ['Hoa tươi, trầu cau', 1], ['Ngũ quả', 1], ['Hương, đèn, trà, nước', 1], ['Chén đũa thìa cho bé', 0]], nam: [['12 chén chè nhỏ, 1 tô chè lớn', 1], ['Xôi, gà hoặc thịt luộc', 1], ['Bánh sinh nhật', 0], ['Hoa tươi, trái cây', 1], ['Hương, đèn, trà, nước', 1], ['Khay đồ bốc: bút, sách, thước, gương, lược, bóng', 0]] };
  Object.assign(KHOI, {
    'xin-chu': xinChu, 'lo-ban': loBan, 'dem-nguoc': demNguoc, 'vong-quay': vongQuay,
    'nam-sinh': function (g) {
      var L = docLk('nam-sinh'); dung(g, oNgay('n', 'Ngày sinh dương lịch', L.sinh || { d: 15, m: 6, y: L.nam || C.NAM_SINH }), function (f, kq) {
        var n = lay(f, 'n'); if (!n || cach(n) > 0) { kq.innerHTML = n ? '<p class="loi-nhap">Ngày sinh nằm sau hôm nay. Bạn xem lại năm.</p>' : SAI; return ''; }
        var t = C.tuoi(n, H), m = MAU_MENH[t.menh.hanh], c = C.cungSao(n.d, n.m, n.y);
        kq.innerHTML = '<div class="co-tranh">' + anhCon(t.am.y, 132) + '<div><p class="kq-lon">Tuổi ' + t.canChi + '</p><p>' + t.tuoi + ' tuổi dương, <b>' + t.mu + ' tuổi mụ</b>. Mệnh ' + t.menh.hanh + ', nạp âm ' + t.menh.ten + '.</p></div></div>' + (t.lechNam ? '<p class="ghi-chu">Bạn sinh trước Tết ' + n.y + ' nên tính theo năm âm lịch ' + t.am.y + '. Nhiều bảng tra chỉ hỏi năm dương và báo nhầm thành ' + XN.canChiNam(n.y) + '.</p>' : '') +
          hang([['Ngày sinh', du(n)], ['Âm lịch', tenAm(t.am) + ' năm ' + t.canChi], ['Màu cùng hành', oMau(m[0])], ['Màu tương sinh', oMau(m[1])], ['Đã sống', '<b>' + so3(t.song) + '</b> ngày'], ['Ngày thứ ' + so3(t.nghin), du(t.ngayNghin)], ['Sinh nhật tới', t.con ? du(t.sinhNhat) + ', còn ' + t.con + ' ngày' : 'Hôm nay. Chúc mừng bạn!'], ['Sinh nhật âm lịch', t.sinhNhatAm ? du(t.sinhNhatAm) : ''], ['Cung hoàng đạo', '<a href="/p/cung-hoang-dao.html' + C.vietLk('cung-sao', { sinh: n }) + '">' + c.ten + (c.giap ? ' hoặc ' + c.giap.ten : '') + '</a>']]);
        return 'Sinh ' + ngan(n) + ': tuổi ' + t.canChi + ', mệnh ' + t.menh.hanh + ' (' + t.menh.ten + '), ' + t.tuoi + ' tuổi dương, ' + t.mu + ' tuổi mụ, đã sống ' + so3(t.song) + ' ngày.';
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

