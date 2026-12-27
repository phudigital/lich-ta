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

    /* ---- Trang danh mục: khung lời, đánh dấu nơi đang xem, tên nơi trên thẻ khi danh sách gồm nhiều danh mục ---- */
    if (d.body.classList.contains('trang-ds')) {
      mayLoi($('.dau-lang .loi'), 'p');
      var day = $('.day-muc>div'), day_ = /[?&]q=/.test(location.search) ? '' : decodeURIComponent(location.pathname).replace(/\+/g, ' '), o_ = day && $$('a', day).filter(function (x) { return decodeURIComponent(x.pathname) === day_; })[0];
      if (o_) { o_.setAttribute('aria-current', 'page'); day.scrollLeft = o_.offsetLeft - (day.clientWidth - o_.offsetWidth) / 2; }
      if (!o_ || o_ === day.firstElementChild) $$('.ds-bai article').forEach(function (x) { var n = $('.nhan-bai', x), t = n && n.textContent.split('|')[0], s = d.createElement('small'); if (t) { s.textContent = t; x.appendChild(s); } });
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
      var CHO = [['Văn khấn', 'khan', 'Đình làng', 'dinh-lang'], ['Tết 2027', 'tet', 'Cổng làng', 'cong-lang'], ['Xem ngày', 'viec', 'Gốc đa', 'cay-da'], ['Lễ tết', 'le', 'Đồng làng', 'khom-lua'], ['Kiến thức lịch', 'hoc', 'Lớp học', 'nha-tranh'], ['Nếp nhà', 'nep', 'Nhà ba gian', 'nha-ngoi'], ['Món xưa', 'mon', 'Chợ quê', 'goi-banh'], ['Áo xưa', 'ao', 'Sân phơi lụa', 'vai-phoi'], ['Nghề xưa', 'nghe', 'Xóm thợ', 'lo-gom'], ['Trò chơi và hội làng', 'hoi', 'Sân hội', 'trong-hoi'], ['Chữ nghĩa', 'chu', 'Bàn sách', 'but-nghien'], ['Đất và người', 'dat', 'Bến nước', 'thuyen-nan']];
      function choCua(b) { for (var i = 0; i < CHO.length; i++) if (b.nhan.indexOf(CHO[i][0]) >= 0) return CHO[i]; return null; }
      function khiNao(s) { var x = /^(\d{4})-(\d\d)-(\d\d)/.exec(s || ''); if (!x) return ''; x = { d: +x[3], m: +x[2], y: +x[1] }; var k = -cach(x); return k <= 0 ? 'Hôm nay' : k === 1 ? 'Hôm qua' : k < 30 ? k + ' ngày trước' : ngan(x); }

      /* Feed của Blogger: slug nằm trong ghi chú <!-- xn:slug --> đầu bài, từ đó ra ảnh nhỏ */
      var thu = null;
      function lay(nhan, tu, so_, xong, loi) {
        if (window.FEED_THU) { var tra = function () { var l = thu.filter(function (b) { return !nhan || b.nhan.indexOf(nhan) >= 0; }); xong(l.slice(tu, tu + so_), l.length); }; return thu ? tra() : fetch(window.FEED_THU).then(function (r) { return r.json(); }).then(function (j) { thu = j; tra(); }).catch(loi); }
        fetch('/feeds/posts/summary' + (nhan ? '/-/' + encodeURIComponent(nhan) : '') + '?alt=json&start-index=' + (tu + 1) + '&max-results=' + so_).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (j) {
          var f = j.feed; xong((f.entry || []).map(function (e) {
            var t = (e.summary || e.content || {}).$t || '', s = /<!--\s*xn:([\w-]+)/.exec(t), u = (e.link || []).filter(function (x) { return x.rel === 'alternate'; })[0];
            return { t: e.title.$t, u: u ? u.href : '#', mo: t.replace(/<!--[^]*?-->/g, '').replace(/<[^>]+>/g, '').trim(), nhan: (e.category || []).map(function (c) { return c.term; }), slug: s && s[1], ngay: e.published && e.published.$t };
          }), +f.openSearch$totalResults.$t);
        }).catch(loi);
      }
      function anh(b, to) { return b.slug ? GOC.replace(/web\/[^/]+\/$/, '') + 'anh/bai-viet/' + (to ? '' : 'nho/') + b.slug + '.webp' : b.anh || ''; }
      function the(b, i, j) {
        var c = choCua(b), dau = i === 0, a = anh(b, dau), k = khiNao(b.ngay), p = b.u.replace(/^https?:\/\/[^/]+/, ''), roi = nghe.indexOf(p) >= 0;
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

    /* ---- 4. Xưởng in: mỗi bát màu một tấm ván ---- */
    (function () {
      var o = $('.xuong-in'); if (!o) return;
      var to = $('.xi-to', o), hinh = $('.xi-hinh', o), bat = $('.xi-bat', o), loi = $('.xi-loi', o), luu = $('[data-xi=luu]', o), het = $('[data-xi=het]', o), chon = CON[XN.ngay(H.d, H.m, H.y).chi], da = {}, ban = 0, luot = 0, cho = [];
      var TEN = { chuot: 'chuột', trau: 'trâu', ho: 'hổ', meo: 'mèo', rong: 'rồng', ran: 'rắn', ngua: 'ngựa', de: 'dê', khi: 'khỉ', ga: 'gà', cho: 'chó', lon: 'lợn' };
      var MAU = [['diep', 'Quét điệp', 'thet', 'Vỏ điệp giã mịn trộn hồ, quét bằng chổi lá thông. Giấy óng lên là nhờ lớp này.'], ['d', 'Đỏ', 'bat-do', 'Màu đỏ lấy từ sỏi son hoặc gỗ vang.'], ['v', 'Vàng', 'bat-vang', 'Màu vàng lấy từ hoa hòe hoặc quả dành dành.'], ['x', 'Xanh lá', 'bat-xanh', 'Màu xanh này lấy từ gỉ đồng.'], ['c', 'Chàm', 'bat-cham', 'Màu xanh chàm lấy từ lá chàm.'], ['k', 'Nét đen', 'bat-den', 'Màu đen lấy từ than lá tre. Ván nét in sau cùng, tranh hiện rõ hẳn.']], co = MAU;
      function dung() { ban = 0; cho.forEach(clearTimeout); cho = []; }
      function xem() {
        var con = co.filter(function (m) { return !da[m[0]]; });
        $$('button', bat).forEach(function (b) { b.setAttribute('aria-pressed', !!da[b.dataset.m]); b.classList.toggle('toi', !!con[0] && con[0][0] === b.dataset.m); });
        luu.disabled = !!con.length; het.disabled = !con.length; if (!con.length) loi.textContent = 'Xong một tờ tranh ' + TEN[chon] + '. Mỗi tờ màu lệch một chút, không tờ nào giống tờ nào.';
      }
      function giay() {
        dung(); da = {}; to.className = 'xi-to'; ['d', 'v', 'x', 'c'].forEach(function (m) { to.style.setProperty('--l' + m, 'translate(' + (Math.random() * 7 - 3.5).toFixed(1) + 'px,' + (Math.random() * 6 - 3).toFixed(1) + 'px)'); });
        loi.textContent = 'Tranh ' + TEN[chon] + (chon === CON[XN.ngay(H.d, H.m, H.y).chi] ? ', con giáp của hôm nay' : '') + '. Quét lớp điệp trước đã.';
      }
      function nap() {
        var l = ++luot; giay(); $$('.xi-con button', o).forEach(function (b) { var d = b.dataset.c === chon, k = b.parentNode; b.setAttribute('aria-pressed', d); if (d) k.scrollLeft = b.offsetLeft - k.offsetLeft - k.clientWidth / 2 + 24; });
        function dat(s) { if (l !== luot) return; hinh.innerHTML = s; co = MAU.filter(function (m) { return m[0] === 'diep' || $('path.' + m[0], hinh); });
          bat.innerHTML = co.map(function (m) { return '<button type="button" data-m="' + m[0] + '" aria-pressed="false"><img alt="" src="' + GOC + 'tranh/trang-chu/' + m[2] + '.svg">' + m[1] + '</button>'; }).join(''); xem(); }
        if (kho[chon]) return dat(kho[chon]);
        fetch(GOC + 'tranh/' + chon + '.svg').then(function (r) { if (!r.ok) throw 0; return r.text(); }).then(function (s) { dat(kho[chon] = s.replace(/<style>[^]*?<\/style>/, '')); }).catch(function () { loi.textContent = 'Chưa lấy được ván in. Bạn kiểm tra mạng rồi chọn lại con giáp.'; });
      }
      function sau(t, f) { cho.push(setTimeout(f, it ? 0 : t)); }
      function inVan(m, xong) {
        if (ban || da[m[0]]) return; ban = 1; da[m[0]] = 1; var lop = m[0] === 'diep' ? 'quet' : 'up'; to.classList.remove('up', 'quet'); void to.offsetWidth; to.classList.add(lop); loi.textContent = m[3];
        if (lop === 'quet') to.classList.add('co-diep');
        sau(lop === 'up' ? 380 : 700, function () { to.classList.add('co-' + m[0]); if (lop === 'up') go(95, .16, .5); });
        sau(900, function () { to.classList.remove(lop); ban = 0; xem(); if (xong) xong(); });
      }
      bat.onclick = function (e) { var b = e.target.closest('button'); if (b) inVan(MAU.filter(function (m) { return m[0] === b.dataset.m; })[0]); };
      het.onclick = function () { (function tiep() { var c = co.filter(function (m) { return !da[m[0]]; })[0]; if (c) inVan(c, function () { sau(120, tiep); }); })(); };
      $('[data-xi=moi]', o).onclick = function () { giay(); xem(); };
      $('.xi-con', o).innerHTML = CON.map(function (c) { return '<button type="button" data-c="' + c + '" aria-label="Tranh ' + TEN[c] + '"><img alt="" loading="lazy" src="' + GOC + 'tranh/' + c + '.svg"></button>'; }).join('');
      $('.xi-con', o).onclick = function (e) { var b = e.target.closest('button'); if (b) { chon = b.dataset.c; nap(); } };
      /* Lưu PNG 1500×1290: nền giấy điệp, tranh đúng độ lệch đang thấy, tên trang ở lề dưới */
      luu.onclick = function () {
        var s = $('svg', hinh).cloneNode(true), css = '.k{fill:#1b1a18}.d{fill:#d2391f}.v{fill:#f3b61f}.x{fill:#2f8f6b}.c{fill:#33558b}.g{fill:#fdfdf9}.n{fill:#8a3f28}' + ['d', 'v', 'x', 'c'].map(function (m) { return '.' + m + '{transform:' + to.style.getPropertyValue('--l' + m) + '}'; }).join(''), st = d.createElementNS('http://www.w3.org/2000/svg', 'style');
        st.textContent = css; s.insertBefore(st, s.firstChild); s.setAttribute('width', 1350); s.setAttribute('height', 1080); var i = new Image();
        i.onload = function () {
          var c = d.createElement('canvas'), x, j, r; c.width = 1500; c.height = 1290; x = c.getContext('2d'); x.fillStyle = '#fbf8ea'; x.fillRect(0, 0, 1500, 1290);
          for (j = 0; j < 900; j++) { x.strokeStyle = j % 3 ? '#fff' : '#e6dfc8'; x.lineWidth = 2; r = Math.random() * 6.3; var a = Math.random() * 1500, b = Math.random() * 1290; x.beginPath(); x.moveTo(a, b); x.lineTo(a + Math.cos(r) * 11, b + Math.sin(r) * 11); x.stroke(); }
          x.drawImage(i, 75, 60, 1350, 1080); x.fillStyle = '#1b1a18'; x.font = '700 44px Phudu, "Be Vietnam Pro", sans-serif'; x.textAlign = 'center'; x.fillText('LichXua.com', 750, 1230);
          c.toBlob(function (b) { var a = d.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'lich-xua-tranh-' + chon + '.png'; a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 5000); }, 'image/png');
        };
        i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(s));
      };
      motLan(o, nap);
    })();
  }

