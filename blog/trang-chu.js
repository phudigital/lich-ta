  /* ===== Trang chủ: ngôi làng Đông Hồ (theme/trang-chu.html, trang-chu-2.html, nguon/trang-chu.css) =====
     Ghép vào giao-dien.js ở dấu CONG_CU_THEM. Không có đoạn này thì mọi đường dẫn và danh sách chuyện vẫn dùng được. */
  function trangChu() {
    var it = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches, RONG = innerWidth >= 900;
    function doc(k) { try { return JSON.parse(localStorage.getItem(k)) || []; } catch (e) { return []; } }
    function an(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    function khi(o, f, le) { if (!o) return; if (!window.IntersectionObserver) return f(true); new IntersectionObserver(function (v) { v.forEach(function (x) { f(x.isIntersecting); }); }, { rootMargin: le || '0px' }).observe(o); }
    function motLan(o, f) { var x = 0; khi(o, function (v) { if (v && !x) { x = 1; f(); } }, '500px'); }

    /* Nhớ chuyện đã nghe để đánh dấu trên trang chủ (chỉ lưu trên máy người đọc) */
    if (d.body.classList.contains('trang-bai')) { var q = doc('xn-da-nghe').filter(function (x) { return x !== location.pathname; }); q.unshift(location.pathname); try { localStorage.setItem('xn-da-nghe', JSON.stringify(q.slice(0, 300))); } catch (e) {} }
    /* ---- Khung lời nói: mây uốn lượn, hai góc xoắn, đuôi cong. huong: 'x' đuôi xuống giữa, 'xt' xuống bên trái, 'xp' xuống bên phải, 't' sang trái, 'l' lên trên ---- */
    function mayLoi(e, huong) {
      var cu = '';
      /* Chữ xuống dòng thì hộp vẫn rộng hết cỡ: đo dòng dài nhất rồi thu hộp lại cho vừa */
      function om() {
        var k = e.textContent + '|' + e.className + '|' + e.parentNode.className + '|' + innerWidth; if (k === cu || !e.firstChild) return; cu = k; e.style.width = '';
        var r = d.createRange(), c = getComputedStyle(e); r.selectNodeContents(e); var b = [].slice.call(r.getClientRects()); if (!b.length) { cu = ''; return; }
        var o = e.offsetWidth / (e.getBoundingClientRect().width || 1), dai_ = Math.max.apply(0, b.map(function (x) { return x.right; })) - Math.min.apply(0, b.map(function (x) { return x.left; }));
        e.style.width = Math.ceil(dai_ * o + 1) + (c.boxSizing === 'border-box' ? parseFloat(c.paddingLeft) + parseFloat(c.paddingRight) : 0) + 'px';
      }
      function ve() {
        om();
        var w = e.offsetWidth, h = e.offsetHeight, L = 32, R = 13, g = typeof huong === 'function' ? huong(e) : huong; if (!w || !h) return;
        /* Bốn cạnh đi theo chiều kim đồng hồ, mỗi cạnh chia thành các múi to nhỏ xen nhau */
        var goc = [[L + R, L + 3], [L + w - 3, L + R], [L + w - R, L + h - 3], [L + 3, L + h - R]], dai = [w - 2 * R, h - 2 * R, w - 2 * R, h - 2 * R], chieu = [[1, 0], [0, 1], [-1, 0], [0, -1]], s = '', f = function (v) { return +v.toFixed(1); };
        var duoi = { x: [2, .5, 10, 27], xt: [2, .86, -12, 26], xp: [2, .14, 12, 26], t: [3, .42, -27, 9], p: [1, .5, 27, 9], l: [0, .3, 10, -27] }[g];
        for (var k = 0; k < 4; k++) {
          var c = chieu[k], n = [c[1], -c[0]], x = goc[k][0], y = goc[k][1], so = Math.max(1, Math.round(dai[k] / 32)), tong = 0, rong = [], i;
          for (i = 0; i < so; i++) tong += rong[i] = 1 + .22 * Math.sin(i * 2.4 + k * 1.7);
          if (!k) s = 'M' + f(x) + ' ' + f(y);
          var o = duoi && duoi[0] === k ? Math.min(so - 1, Math.floor(so * duoi[1])) : -1;
          for (i = 0; i < so; i++) {
            var d = dai[k] * rong[i] / tong, u = Math.min(9, d * .3), P = function (t, cao) { return f(x + c[0] * d * t + n[0] * cao) + ' ' + f(y + c[1] * d * t + n[1] * cao); };
            if (i === o) { var a = Math.min(.3, 7 / d), mx = x + c[0] * d * .5 + duoi[2] + n[0] * 3, my = y + c[1] * d * .5 + duoi[3] + n[1] * 3; s += 'C' + P(.06, u * .8) + ' ' + P(.5 - a - .1, u) + ' ' + P(.5 - a, u * .6) + 'Q' + P(.5 - a * .4, u + 12) + ' ' + f(mx) + ' ' + f(my) + 'Q' + P(.5 + a * 1.1, u + 9) + ' ' + P(.5 + a, u * .6) + 'C' + P(.6 + a, u) + ' ' + P(.94, u * .8) + ' ' + P(1, 0); }
            else s += 'C' + P(.1, u) + ' ' + P(.9, u) + ' ' + P(1, 0);
            x += c[0] * d; y += c[1] * d;
          }
          var q = goc[(k + 1) % 4]; s += 'A10.5 10.5 0 1 1 ' + f(q[0]) + ' ' + f(q[1]);
        }
        var xoan = 'M0 0q1 9-6.5 9.5q-6 0-6-5q0-4 4-4q2.8 0 2.8 2.6', W = w + 2 * L, H_ = h + 2 * L;
        e.style.setProperty('--khung', 'url("data:image/svg+xml,' + encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' width='" + W + "' height='" + H_ + "' viewBox='0 0 " + W + ' ' + H_ + "'><g fill='none' stroke='#1b1a18' stroke-linejoin='round' stroke-linecap='round'><path fill='#fdfdf9' stroke-width='3' d='" + s + "Z'/><path stroke-width='2' transform='translate(" + (L + R) + ' ' + (L + 3) + ")' d='" + xoan + "'/><path stroke-width='2' transform='translate(" + (W - L - R) + ' ' + (H_ - L - 3) + ") rotate(180)' d='" + xoan + "'/></g></svg>") + '")');
      }
      if (e) { ve(); if (window.ResizeObserver) new ResizeObserver(ve).observe(e); if (window.MutationObserver) { var mo = new MutationObserver(ve); mo.observe(e.parentNode, { attributes: true, attributeFilter: ['class'] }); mo.observe(e, { childList: true }); } if (d.fonts && d.fonts.ready) d.fonts.ready.then(function () { cu = ''; ve(); }); }
    }

    /* ---- Đọc danh sách chuyện từ feed: trang chủ, Chuyện làng, trang danh mục và trang tìm dùng chung ---- */
    var CHO = [['Văn khấn', 'khan', 'Đình làng', 'dinh-lang'], ['Tết 2027', 'tet', 'Cổng làng', 'cong-lang'], ['Xem ngày', 'viec', 'Gốc đa', 'cay-da'], ['Lễ tết', 'le', 'Đồng làng', 'khom-lua'], ['Kiến thức lịch', 'hoc', 'Lớp học', 'nha-tranh'], ['Nếp nhà', 'nep', 'Nhà ba gian', 'nha-ngoi'], ['Món xưa', 'mon', 'Chợ quê', 'goi-banh'], ['Áo xưa', 'ao', 'Sân phơi lụa', 'vai-phoi'], ['Nghề xưa', 'nghe', 'Xóm thợ', 'lo-gom'], ['Trò chơi và hội làng', 'hoi', 'Sân hội', 'trong-hoi'], ['Chữ nghĩa', 'chu', 'Bàn sách', 'but-nghien'], ['Đất và người', 'dat', 'Bến nước', 'thuyen-nan']];
    function choCua(b) { for (var i = 0; i < CHO.length; i++) if (b.nhan.indexOf(CHO[i][0]) >= 0) return CHO[i]; return null; }
    function khiNao(s) { var x = /^(\d{4})-(\d\d)-(\d\d)/.exec(s || ''); if (!x) return ''; x = { d: +x[3], m: +x[2], y: +x[1] }; var k = -cach(x); return k <= 0 ? 'Hôm nay' : k === 1 ? 'Hôm qua' : k < 30 ? k + ' ngày trước' : ngan(x); }

    /* Feed của Blogger: slug nằm trong ghi chú <!-- xn:slug --> đầu bài, từ đó ra ảnh nhỏ */
    var thu = null;
    function lay(nhan, tu, so_, xong, loi, tim) {
      if (window.FEED_THU) { var tra = function () { var l = thu.filter(function (b) { return (!nhan || b.nhan.indexOf(nhan) >= 0) && (!tim || (b.t + ' ' + b.mo).toLowerCase().indexOf(tim.toLowerCase()) >= 0); }); xong(l.slice(tu, tu + so_), l.length); }; return thu ? tra() : fetch(window.FEED_THU).then(function (r) { return r.json(); }).then(function (j) { thu = j; tra(); }).catch(loi); }
      fetch('/feeds/posts/summary' + (nhan ? '/-/' + encodeURIComponent(nhan) : '') + '?alt=json&start-index=' + (tu + 1) + '&max-results=' + so_ + (tim ? '&q=' + encodeURIComponent(tim) : '')).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (j) {
        var f = j.feed; xong((f.entry || []).map(function (e) {
          var t = (e.summary || e.content || {}).$t || '', s = /<!--\s*xn:([\w-]+)/.exec(t), u = (e.link || []).filter(function (x) { return x.rel === 'alternate'; })[0];
          return { t: e.title.$t, u: u ? u.href : '#', mo: t.replace(/<!--[^]*?-->/g, '').replace(/<[^>]+>/g, '').trim(), nhan: (e.category || []).map(function (c) { return c.term; }), slug: s && s[1], ngay: e.published && e.published.$t };
        }), +f.openSearch$totalResults.$t);
      }).catch(loi);
    }
    function anh(b, to) { return b.slug ? GOC.replace(/web\/[^/]+\/$/, '') + 'anh/bai-viet/' + (to ? '' : 'nho/') + b.slug + '.webp' : b.anh || ''; }

    /* ---- Trang danh mục: khung lời, đánh dấu nơi đang xem, tên nơi trên thẻ khi danh sách gồm nhiều danh mục ---- */
    if (d.body.classList.contains('trang-ds')) {
      mayLoi($('.dau-lang .loi'), 'p');
      var day = $('.day-muc>div'), day_ = /[?&]q=/.test(location.search) ? '' : decodeURIComponent(location.pathname).replace(/\+/g, ' '), o_ = day && $$('a', day).filter(function (x) { return decodeURIComponent(x.pathname) === day_; })[0];
      if (o_) { o_.setAttribute('aria-current', 'page'); day.scrollLeft = o_.offsetLeft - (day.clientWidth - o_.offsetWidth) / 2; }
      danhSach(o_, o_ && o_ === day.firstElementChild);
    }

    /* ---- Danh sách chuyện. Blogger chỉ in ra vài bài một trang nên phần còn lại lấy từ feed; không có JS hoặc feed hỏng thì danh sách gốc vẫn còn.
       Lưới 4 cột luôn kín hàng: có thẻ lớn 2×2 (b-lon), biển tên nơi giãn 2–4 ô (b-2…b-4), ô mời sang nơi khác ở cuối. ---- */
    function danhSach(o_, tatCa) {
      var goc = $('.ds-bai'), m = goc ? goc.closest('.muc') : $('.trang-ds .muc'), pt = $('.phan-trang', m), tim = (/[?&]q=([^&]*)/.exec(location.search) || [])[1], nhan = tim || tatCa ? '' : o_ ? $('span', o_).textContent : decodeURIComponent((/\/label\/([^/?]+)/.exec(location.pathname) || [])[1] || '');
      if (tim) try { tim = decodeURIComponent(tim.replace(/\+/g, ' ')); } catch (e) {}
      function the(b, to, khongNhan) {
        var a = anh(b, to), c = choCua(b);
        return '<article' + (a ? ' class="co-anh"' : '') + '>' + (a ? '<img class="anh-nho" alt="" loading="lazy" decoding="async" width="480" height="270" src="' + an(a) + '">' : '') + '<h3><a href="' + an(b.u) + '">' + an(b.t) + '</a></h3><p>' + an(b.mo.slice(0, 170)) + '</p>' + (c && !khongNhan ? '<small>' + c[0] + '</small>' : '') + '</article>';
      }
      function hong(o) { $$('.anh-nho', o).forEach(function (i) { i.onerror = function () { var a = i.parentNode; i.remove(); a.classList.remove('co-anh'); }; }); }
      /* Danh sách chính: từ năm chuyện thì chuyện đầu là thẻ lớn 2×2; hàng cuối còn hở thì đặt một ô mời sang nơi kế bên */
      function xepGoc(het) {
        var ds = $$('article', goc), n = ds.length, lon = n > 4, ho = (4 - (lon ? n - 1 : n) % 4) % 4, cu = $('.cl-noi', goc), i; if (cu) cu.remove(); if (!n) return;
        ds[0].classList.toggle('b-don', !lon); if (!het || !ho) return;
        CHO.forEach(function (c, k) { if (c[0] === nhan) i = k + 1; }); goc.insertAdjacentHTML('beforeend', bien(CHO[(i || 0) % CHO.length], 'Mời sang')); $('.cl-noi', goc).classList.add('b-' + ho);
      }
      function bien(c, nut) {
        var lk = $$('.nha-dinh a').filter(function (a) { return a.textContent.trim() === c[0]; })[0], u = lk ? lk.getAttribute('href') : '/search/label/' + encodeURIComponent(c[0]), ta = lk ? lk.dataset.ta.replace(/^[^:]*:\s*/, '') : '';
        return '<div class="cl-noi cl-' + c[1] + '"><img alt="" loading="lazy" width="200" height="150" src="' + GOC + 'tranh/canh/' + c[3] + '.svg"><h2><a href="' + an(u) + '">' + c[0] + '</a></h2><p><b>' + c[2] + '</b> ' + an(ta.charAt(0).toUpperCase() + ta.slice(1)) + '</p><span class="cl-het">' + nut + '</span></div>';
      }
      function tenNhan(x) { var n = $('.nhan-bai', x), t = n && n.textContent.split('|')[0], s = d.createElement('small'); if (t && !$('small', x)) { s.textContent = t; x.appendChild(s); } }
      function them(ds, het) { /* so theo pathname: trên điện thoại Blogger thêm ?m=1 vào link nó in ra, feed thì không */
        var cu = $$('h3 a', goc).map(function (a) { return a.pathname; }), o = d.createElement('div'); o.innerHTML = ds.map(function (b, i) { return the(b, !cu.length && !i, nhan); }).join(''); hong(o);
        $$('article', o).forEach(function (x) { if (cu.indexOf($('h3 a', x).pathname) < 0) goc.appendChild(x); }); xepGoc(het);
      }
      function khoi(lop, dau) { var s = d.createElement('section'); s.className = 'cl-muc ' + lop; s.innerHTML = dau + '<div class="ds-bai"></div>'; m.appendChild(s); return $('.ds-bai', s); }

      if (goc) { if (!nhan) $$('article', goc).forEach(tenNhan); xepGoc(); }
      if (/[?&](updated-max|start)=/.test(location.search)) return;

      if (tatCa) {
        if (!goc) return;
        lay('', 0, 5, function (ds) { them(ds); $$('article', goc).slice(5).forEach(function (x) { x.remove(); }); xepGoc(1); if (pt) pt.remove(); }, function () {});
        CHO.forEach(function (c) {
          var o = khoi('cl-' + c[1], ''), s = o.parentNode; s.setAttribute('aria-label', c[0]); o.setAttribute('aria-busy', 'true');
          o.innerHTML = bien(c, 'Vào xem');
          motLan(s, function () {
            lay(c[0], 0, 7, function (ds, t) {
              o.removeAttribute('aria-busy'); if (!ds.length) return s.remove(); if (ds.length === 5) ds.pop(); var n = ds.length; /* biển + chuyện luôn đủ hàng bốn ô */
              $('.cl-het', o).textContent = t > 1 ? 'Xem cả ' + t + ' chuyện' : 'Vào xem'; if (t > 4) s.classList.add('cl-nhieu');
              o.insertAdjacentHTML('beforeend', ds.map(function (b) { return the(b, 0, 1); }).join('')); hong(o); if (n === 4) $('article', o).classList.add('b-lon'); else if (n !== 3 && n !== 7) $('.cl-noi', o).classList.add('b-' + (n < 3 ? 4 - n : 2));
            }, function () { o.removeAttribute('aria-busy'); $('.cl-noi', o).classList.add('b-4'); });
          });
        });
        return;
      }

      /* Một danh mục hoặc một lượt tìm: 13 chuyện đầu, bấm Kể tiếp thêm 12. Ít chuyện thì mời sang nơi khác cho trang khỏi trống */
      function noiKhac(it_) {
        lay('', 0, 30, function (ds) {
          var co = goc ? $$('h3 a', goc).map(function (a) { return a.pathname; }) : [], l = d.createElement('a'); ds = ds.filter(function (b) { l.href = b.u; return co.indexOf(l.pathname) < 0 && (!nhan || b.nhan.indexOf(nhan) < 0); }).slice(0, it_); if (!ds.length) return;
          var o = khoi('cl-khac', '<div class="cl-dau"><h2>Chuyện mới ở nơi khác</h2><a class="nut" href="' + an($('.day-muc a').getAttribute('href')) + '">Tất cả chuyện làng</a></div>'); o.innerHTML = ds.map(function (b) { return the(b); }).join(''); hong(o); if (ds.length < 5) $('article', o).classList.add('b-don');
        }, function () {});
      }
      if (!goc) return noiKhac(9);
      var da = 0, cuoi = d.createElement('div'), nutTiep; cuoi.className = 'cl-tiep'; cuoi.innerHTML = '<button class="nut chinh" type="button">Kể tiếp</button>'; nutTiep = $('button', cuoi); nutTiep.onclick = function () { goi(12); };
      function goi(so_) {
        nutTiep.disabled = true;
        lay(nhan, da, so_, function (ds, t) { var lan1 = !da; nutTiep.disabled = false; if (!ds.length) return lan1 ? noiKhac(9) : cuoi.remove(); da += ds.length; them(ds, da >= t); if (pt) { pt.replaceWith(cuoi); pt = null; } cuoi.hidden = da >= t; if (lan1) noiKhac(t < 9 ? 9 : 5); }, function () { nutTiep.disabled = false; if (da) location.href = '/search' + (nhan ? '/label/' + encodeURIComponent(nhan) : '?q=' + encodeURIComponent(tim || '')); }, tim);
      }
      goi(13);
    }
    if (!d.body.classList.contains('trang-chu')) return;

    /* Tiếng gõ: trống làng và tiếng ván, làm bằng WebAudio nên không tải tệp nào */
    var may;
    function go(cao, dai, to) {
      try {
        may = may || new (window.AudioContext || window.webkitAudioContext)(); var t = may.currentTime, o = may.createOscillator(), g = may.createGain();
        o.frequency.setValueAtTime(cao, t); o.frequency.exponentialRampToValueAtTime(cao * .38, t + dai); g.gain.setValueAtTime(to, t); g.gain.exponentialRampToValueAtTime(.001, t + dai);
        o.connect(g); g.connect(may.destination); o.start(t); o.stop(t + dai);
      } catch (e) {}
    }

    mayLoi($('.lg-noi'), 'x'); mayLoi($('.gd-moi .loi'), 't');
    $$('.dl-loi').forEach(function (e) { mayLoi(e, function () { return innerWidth < 600 ? '' : e.parentNode.classList.contains('phai') ? 'xp' : 'xt'; }); });

    /* ---- 1. Cảnh làng ---- */
    (function () {
      var o = $('.lang'), v = o && $('.lang-ve', o); if (!v) return;
      var daIn = 1, n = XN.ngay(H.d, H.m, H.y), noi_ = $('.lg-noi', v), ep = null, dem = $('.lg-dem', o);
      try { daIn = it || sessionStorage.getItem('xn-in'); sessionStorage.setItem('xn-in', 1); } catch (e) {}

      /* Cảnh sơ (ván màu) và ông Đồ có sẵn trong trang. Phần còn lại tải lần lượt, xong lượt này mới tới lượt sau: 1 vật chuyển động, 2 người quanh ông Đồ, nét mực của cả làng, 3 vật phụ.
         Mạng rất yếu hoặc người đọc bật tiết kiệm dữ liệu thì dừng sau lượt 2, khi mạng khá lên mới in tiếp. */
      var mang = navigator.connection, daVe = '';
      function yeu() { return mang && (mang.saveData || /2g/.test(mang.effectiveType)); }
      function thay(x) { if (!x.offsetParent) return false; var a = x.getBoundingClientRect(); return !x.closest('.v') || x.closest('.di,.vit') || (a.left > -300 && a.left < innerWidth + 300); }
      function luot(k) {
        return Promise.all($$('img[data-luot="' + k + '"][data-src]', v).filter(thay).map(function (x) { return new Promise(function (r) { x.onload = x.onerror = r; x.src = x.dataset.src; x.removeAttribute('data-src'); }); }));
      }
      function inNet() {
        var gan = innerWidth < 600 ? 'lang-gan-nho' : 'lang-gan'; if (daVe === gan || daVe === 'lang-gan') return;
        return Promise.all(['lang-xa', gan].map(function (t) { return fetch(GOC + 'tranh/trang-chu/' + t + '.svg').then(function (r) { if (!r.ok) throw 0; return r.text(); }); })).then(function (s) {
          $$('[data-lop]', v).forEach(function (g, i) { g.innerHTML = s[i].replace(/<style>[^]*?<\/style>/, ''); }); daVe = gan;
          if (!daIn) { daIn = 1; v.classList.add('dang-in'); setTimeout(function () { v.classList.remove('dang-in'); }, 1300); }
        }).catch(function () {});
      }
      function taiCanh() { return luot(1).then(function () { return luot(2); }).then(function () { if (!yeu()) return Promise.resolve(inNet()).then(function () { return luot(3); }); }); }
      if (mang && mang.addEventListener) mang.addEventListener('change', function () { if (!yeu()) taiCanh(); });
      var henCo; addEventListener('resize', function () { clearTimeout(henCo); henCo = setTimeout(taiCanh, 400); });
      khi(v, function (x) { o.classList.toggle('song', x); });

      /* Trời theo giờ thật: mặt trời đi từ 5 giờ đến 18 giờ 30, phần còn lại là trăng đúng ngày âm */
      function troi() {
        var h = new Date(), g = h.getHours() + h.getMinutes() / 60, sang = g >= 5 && g < 18.5, b = !sang ? 'dem' : g < 7 ? 'som' : g < 16.5 ? 'ngay' : 'chieu', t = sang ? (g - 5) / 13.5 : ((g + 5.5) % 24) / 10.5;
        if (ep && ep !== (sang ? 'ngay' : 'dem')) { b = ep; t = .5; }
        o.dataset.buoi = b; var rong = RONG ? [30, 34] : [46, 42]; v.style.setProperty('--di', rong[0] + t * rong[1] + '%'); v.style.setProperty('--cao', Math.pow(2 * t - 1, 2).toFixed(2));
        $('span', dem).textContent = b === 'dem' ? 'Cho trời sáng' : 'Cho đêm xuống'; var hd = GOC + 'tranh/canh/' + (b === 'dem' ? 'mat-troi' : 'mat-trang') + '.svg'; if ($('img', dem).src !== hd) $('img', dem).src = hd;
      }
      $('.lg-trang', v).innerHTML = trang(n); troi(); taiCanh(); setInterval(function () { if (o.classList.contains('song')) troi(); }, 60000);
      dem.onclick = function () { ep = o.dataset.buoi === 'dem' ? 'ngay' : 'dem'; troi(); };

      /* Ông Đồ nói chuyện: bấm vào ông thì đổi câu */
      var y = XN.sangAm(H.d, H.m, H.y).y + 1, con_ = cach(XN.sangDuong(1, 1, y)), g = new Date().getHours(), i = 0;
      var LOI = [g < 10 ? 'Chào buổi sáng. Hôm nay ' + tenAm(n.al) + ' đấy.' : g < 18 ? 'Mời ngồi. Hôm nay ' + tenAm(n.al) + ' đấy.' : 'Tối rồi, ngồi nghe ông kể một chuyện nhé.', 'Ông kể, mấy đứa nhỏ quay lại gửi cho con cháu ở xa.', con_ + ' ngày nữa là Tết ' + XN.canChiNam(y) + '.', 'Cháu thử đánh cái trống đằng kia xem.', 'Kéo xuống dưới có xưởng in, cháu in lấy một tờ tranh mang về.'];
      if (RONG) noi_.textContent = LOI[0];
      $('.ong-do', v).onclick = function () { if (noi_.textContent) i++; noi_.textContent = LOI[i % LOI.length]; sen(); };

      function sen() {
        if (it) return; var s = new Image(); s.src = GOC + 'tranh/trang-chu/tim.svg'; s.alt = ''; s.className = 'sen-bay'; s.style.setProperty('--le', Math.round(Math.random() * 90 - 45) + 'px'); s.style.setProperty('--ng', Math.round(Math.random() * 60 - 30) + 'deg');
        $('.lg-nguoi', v).appendChild(s); setTimeout(function () { s.remove(); }, 3500);
      }
      setInterval(function () { if (o.classList.contains('song') && !d.hidden) sen(); }, 2600);
      var tr = $('.trong', v); tr.onclick = function () { tr.classList.remove('go'); void tr.offsetWidth; tr.classList.add('go'); [0, 280, 560].forEach(function (t, j) { setTimeout(function () { go(j === 2 ? 120 : 150, .5, .8); }, t); }); setTimeout(function () { tr.classList.remove('go'); }, 1600); };
    })();

    /* ---- 2. Ông Đồ Nghiên kể chuyện ---- */
    (function () {
      var goc = $('.ds-bai'); if (!goc) return;
      var m = goc.closest('.muc'), pt = $('.phan-trang', m), BUOC = 6, DAU = 9, loc = '', bai = [], tong = 0, luot = 0, nghe = doc('xn-da-nghe');
      function the(b, i, j) {
        var c = choCua(b), dau = i === 0, a = anh(b, dau), k = khiNao(b.ngay), p = b.u.replace(/^https?:\/\/[^/]+|[?#].*$/g, ''), roi = nghe.indexOf(p) >= 0;
        return '<article class="truyen' + (dau ? ' dang-ke' : '') + (roi ? ' nghe-roi' : '') + ' moi-in" style="--j:' + j + '">' + (dau ? '' : '<div class="tr-to">') +
          '<span class="tr-tranh">' + (a ? '<img class="tr-anh" alt="" loading="lazy" decoding="async" width="480" height="270" src="' + an(a) + '">' : '') + '</span><div class="tr-chu"><h3><a href="' + an(b.u) + '">' + an(b.t) + '</a></h3>' +
          (dau && b.mo ? '<p class="tr-mo">' + an(b.mo.length > 170 ? b.mo.slice(0, 170).replace(/\s+\S*$/, '') + '…' : b.mo) + '</p>' : '') + '<p class="tr-noi">' + (c ? '<b>' + c[2] + '</b>' : '') + (roi ? '<span>Bạn nghe rồi</span>' : k ? '<span>' + k + '</span>' : '') + '</p>' +
          (dau ? '<img class="tr-ong" alt="" loading="lazy" src="' + GOC + 'cu-do/cu-do-goi-video.svg">' : '') + '</div>' + (dau ? '' : '</div>') + '</article>';
      }
      $$('article', goc).forEach(function (a) { var l = $('h3 a', a), p = $('p', a), n = $('.nhan-bai', a); bai.push({ t: l.textContent, u: l.getAttribute('href'), mo: p ? p.textContent : '', nhan: n ? n.textContent.split('|') : [], anh: (a.dataset.anh || '').replace(/(\/bai-viet\/)([\w-]+\.webp)$/, '$1nho/$2') }); });

      m.classList.add('ke-chuyen');
      var dau = d.createElement('div'); dau.className = 'kc-dau'; dau.innerHTML = '<div><h2>Ông Đồ Nghiên kể chuyện</h2><p>Chuyện nếp nhà, món ăn, hội làng. Chọn một nơi trong làng để nghe chuyện ở đó.</p></div>' + nut + '" data-xin>Xin ông một chuyện bất kỳ</button>';
      $('h2', m).replaceWith(dau);
      var hang = d.createElement('div'); hang.className = 'kc-loc'; hang.setAttribute('role', 'group'); hang.setAttribute('aria-label', 'Lọc chuyện theo nơi trong làng');
      hang.innerHTML = '<button type="button" data-n="" aria-pressed="true">Mới kể</button>' + CHO.map(function (c) { return '<button type="button" data-n="' + c[0] + '" aria-pressed="false"><img alt="" loading="lazy" src="' + GOC + 'tranh/canh/' + c[3] + '.svg">' + c[0] + '</button>'; }).join('');
      goc.before(hang); goc.className = 'kc-ds'; goc.setAttribute('aria-live', 'polite');
      var cuoi = d.createElement('div'); cuoi.className = 'kc-cuoi'; cuoi.innerHTML = nut + ' chinh" data-tiep>Kể tiếp</button><a class="nut" href="/search">Tất cả chuyện</a>'; if (pt) pt.replaceWith(cuoi); else m.appendChild(cuoi);
      if (innerWidth < 760) cuoi.appendChild($('[data-xin]', dau));
      var tiep = $('[data-tiep]', cuoi);
      function ve(tu) {
        var h = bai.slice(tu).map(function (b, i) { return the(b, tu + i, i); }).join(''); if (tu) goc.insertAdjacentHTML('beforeend', h); else goc.innerHTML = h || '<p class="kc-trong">Chuyện ở nơi này ông đang soạn. Bạn ghé nơi khác trước nhé.</p>';
        tiep.hidden = tong && bai.length >= tong; goc.removeAttribute('aria-busy');
        $$('.tr-anh', goc).forEach(function (i) { i.onerror = function () { i.remove(); }; });
      }
      function goi(tu, so_) {
        var l = ++luot; goc.setAttribute('aria-busy', 'true');
        lay(loc, tu, so_, function (ds, t) { if (l !== luot) return; tong = t; bai = tu ? bai.concat(ds) : ds; ve(tu); }, function () { if (l !== luot) return; goc.removeAttribute('aria-busy'); if (loc) location.href = '/search/label/' + encodeURIComponent(loc); else if (tu) location.href = '/search'; });
      }
      ve(0); motLan(m, function () { if (!loc && bai.length < DAU) goi(0, DAU); });
      hang.onclick = function (e) { var b = e.target.closest('button'); if (!b) return; loc = b.dataset.n; $$('button', hang).forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: it ? 'auto' : 'smooth' }); goi(0, DAU); };
      tiep.onclick = function () { goi(bai.length, innerWidth >= 1152 ? 8 : BUOC); };
      $('[data-xin]', m).onclick = function () {
        var b = this; b.disabled = true;
        lay('', 0, 1, function (x, t) { lay('', Math.floor(Math.random() * t), 1, function (ds) { b.disabled = false; if (!ds[0]) return; var c = $('.truyen', goc), h = the(ds[0], 0, 0); if (c) c.outerHTML = h; else goc.innerHTML = h; bai[0] = ds[0]; c = $('.truyen', goc); go(170, .14, .25); c.scrollIntoView({ block: 'center', behavior: it ? 'auto' : 'smooth' }); }, function () { b.disabled = false; }); }, function () { b.disabled = false; });
      };
    })();

    /* ---- 3. Đường làng: cuộn tới đâu ông Đồ đi tới đó ---- */
    (function () {
      var o = $('.dl-canh'); if (!o) return;
      var c = $('.dl-cuon', o), a = $$('.dl-dai a', o), ong = $('.dl-ong', o), loi = $('.dl-loi', o), cu = -1, truoc = 0, nghi, cho = 0;
      function dat() {
        cho = 0; var het = c.scrollWidth - c.clientWidth, w = a[0].offsetWidth, p = het > 0 ? c.scrollLeft / het : 0, x = w * .5 + p * w * (a.length - 1) - c.scrollLeft, i = Math.round(p * (a.length - 1));
        ong.style.setProperty('--ox', x.toFixed(1)); ong.classList.toggle('phai', x > c.clientWidth * .5);
        if (i !== cu) { cu = i; a.forEach(function (e, j) { e.classList.toggle('den', j === i); }); loi.textContent = a[i].dataset.loi; }
      }
      c.addEventListener('scroll', function () {
        if (!cho) cho = requestAnimationFrame(dat); var s = c.scrollLeft; if (Math.abs(s - truoc) > 1) { ong.classList.toggle('lui', s < truoc); ong.classList.add('di'); } truoc = s;
        clearTimeout(nghi); nghi = setTimeout(function () { ong.classList.remove('di'); }, 160);
      }, { passive: true });
      function toi(i) { i = Math.max(0, Math.min(a.length - 1, i)); c.scrollTo({ left: (c.scrollWidth - c.clientWidth) * i / (a.length - 1), behavior: it ? 'auto' : 'smooth' }); }
      $$('[data-di]').forEach(function (b) { b.onclick = function () { toi(cu + +b.dataset.di); }; });
      a.forEach(function (e, i) { e.addEventListener('focus', function () { if (e.matches(':focus-visible')) toi(i); }); });
      /* Kéo bằng chuột */
      var k = null; c.addEventListener('pointerdown', function (e) { if (e.pointerType === 'mouse' && !e.button) k = { x: e.clientX, s: c.scrollLeft, r: 0 }; });
      window.addEventListener('pointermove', function (e) { if (!k) return; var dx = e.clientX - k.x; if (Math.abs(dx) > 5) { k.r = 1; c.classList.add('keo'); } if (k.r) c.scrollLeft = k.s - dx; });
      window.addEventListener('pointerup', function () { if (k) { k = null; setTimeout(function () { c.classList.remove('keo'); }, 30); } });
      c.addEventListener('dragstart', function (e) { e.preventDefault(); });
      window.addEventListener('resize', dat); dat();
    })();
  }

