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

