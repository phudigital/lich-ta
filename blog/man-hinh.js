
  /* ===== Thêm ra màn hình: nút ở trang chủ và đầu mỗi công cụ, bảng chỉ cách làm theo từng máy, lời mời sau 45 giây =====
     Thẻ manifest, icon và tên do cong-cu/cai-dat.mjs ghi sẵn trong <head>; trang không có thẻ đó (bài viết, liên hệ…) thì đoạn này không làm gì. */
  function manHinh() {
    var man = $('link[rel="manifest"]'); if (!man) return;
    var slug = /([\w-]+)\.webmanifest/.exec(man.getAttribute('href'))[1], nha = slug === 'trang-chu', ten = nha ? 'Lịch Xưa' : (($('meta[name="apple-mobile-web-app-title"]') || {}).content || 'công cụ này'), hinh = ($('link[rel="apple-touch-icon"]') || {}).href || '';
    var ua = navigator.userAgent, ip = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1), an = /Android/.test(ua);
    var trongApp = /FBAN|FBAV|FB_IAB|Instagram|Zalo|TikTok|musical_ly|Bytedance|\bLine\//i.test(ua), cho = null, KHOA = 'xn-man-hinh', NGAY = 864e5;
    function mo(kieu) { return window.matchMedia && matchMedia('(display-mode:' + kieu + ')').matches; }
    if (navigator.standalone || mo('standalone') || mo('minimal-ui') || mo('fullscreen')) { d.documentElement.classList.add('da-cai'); return; }
    function nho() { try { return JSON.parse(localStorage.getItem(KHOA)) || {}; } catch (e) { return {}; } }
    function ghi(k, v) { var n = nho(); n[k] = v; try { localStorage.setItem(KHOA, JSON.stringify(n)); } catch (e) {} }
    function dem(viec) { if (window.gtag) gtag('event', 'them_man_hinh', { viec: viec, cong_cu: slug }); }

    /* Trình duyệt Chrome, Edge, Cốc Cốc, Samsung báo trang cài được thì giữ lại, bấm nút mới hỏi */
    window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); cho = e; });
    window.addEventListener('appinstalled', function () { ghi('hoi', Date.now()); cho = null; dongMoi(); dem('da_cai'); });

    var CHIA = '<svg class="mh-hinh" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V3M8 7l4-4 4 4M7 10H5v11h14V10h-2"/></svg>', CONG = '<svg class="mh-hinh" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M12 8v8M8 12h8"/></svg>', CHAM = '<svg class="mh-hinh" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5h.01M12 12h.01M12 19h.01"/></svg>';
    function cachLam() {
      if (trongApp) return ['Trang đang mở trong một ứng dụng khác nên chưa thêm được. Bạn mở bằng trình duyệt trước nhé.', ['Bấm <b>Chép link</b> bên dưới.', 'Mở <b>' + (ip ? 'Safari' : 'Chrome') + '</b>, dán link vào thanh địa chỉ.', 'Bấm lại nút <b>Thêm ra màn hình</b> trên trang.'], 1];
      if (ip) return ['', ['Bấm nút <b>Chia sẻ</b> ' + CHIA + ' của trình duyệt. Không thấy thì bấm dấu <b>•••</b> trước.', 'Kéo danh sách xuống, chọn <b>Thêm vào MH chính</b> ' + CONG + ' (Add to Home Screen).', 'Bấm <b>Thêm</b>. Icon ' + ten + ' hiện ngay trên màn hình.']];
      if (an) return ['', ['Bấm dấu ba chấm ' + CHAM + ' ở góc trình duyệt.', 'Chọn <b>Thêm vào màn hình chính</b> hoặc <b>Cài đặt ứng dụng</b>.', 'Bấm <b>Thêm</b> hoặc <b>Cài đặt</b>.']];
      if (/Firefox/.test(ua)) return ['Firefox trên máy tính chưa cài được trang web. Bạn đánh dấu trang để mở cho nhanh.', ['Bấm <b>Ctrl + D</b> (máy Mac: <b>⌘ + D</b>).', 'Chọn <b>Thanh dấu trang</b> rồi bấm <b>Lưu</b>.']];
      if (/Macintosh/.test(ua) && !/Chrome/.test(ua)) return ['', ['Trên thanh menu, bấm <b>Tệp</b> (File).', 'Chọn <b>Thêm vào Dock</b> (Add to Dock), rồi bấm <b>Thêm</b>.']];
      return ['', ['Bấm dấu ba chấm ' + CHAM + ' ở góc trình duyệt.', 'Tìm mục <b>Cài đặt trang dưới dạng ứng dụng</b> hoặc <b>Tạo lối tắt</b>.', 'Bấm <b>Cài đặt</b>. Lịch nằm sẵn trên máy như một ứng dụng.']];
    }
    var bang = null;
    function moBang() {
      var c = cachLam(); dongMoi();
      if (!bang) { bang = d.createElement('dialog'); bang.className = 'mh-bang'; bang.setAttribute('aria-labelledby', 'mh-tua'); d.body.appendChild(bang); bang.addEventListener('click', function (e) { if (e.target === bang) bang.close(); }); }
      bang.innerHTML = '<div class="mh-than"><div class="mh-dau"><img src="' + hinh + '" alt="" width="64" height="64"><h2 id="mh-tua">Thêm ' + (nha ? 'Lịch Xưa' : '“' + ten + '”') + ' ra màn hình</h2></div>' + (c[0] ? '<p>' + c[0] + '</p>' : '') + '<ol>' + c[1].map(function (x) { return '<li><span>' + x + '</span></li>'; }).join('') + '</ol>' +
        '<p class="mh-ghi">' + (nha ? 'Muốn thêm riêng một công cụ, bạn mở <a href="/p/cong-cu.html">công cụ đó</a> rồi bấm nút này. Mỗi công cụ có icon riêng.' : 'Icon này mở thẳng công cụ. Muốn mở lịch hôm nay, bạn thêm từ <a href="/">trang chủ</a>.') + '</p><div class="hang">' + (c[2] ? nut + ' mh-chep">Chép link</button>' : '') + nut + ' chinh mh-dong">Đã hiểu</button></div></div>';
      $('.mh-dong', bang).onclick = function () { bang.close(); }; var cp = $('.mh-chep', bang); if (cp) cp.onclick = function () { chep(cp, location.origin + location.pathname); };
      if (bang.showModal) bang.showModal(); else bang.setAttribute('open', '');
      dem('xem_cach');
    }
    function them() {
      ghi('hoi', Date.now());
      if (!cho) return moBang();
      var p = cho; cho = null; dongMoi(); p.prompt(); if (p.userChoice) p.userChoice.then(function (k) { dem(k.outcome === 'accepted' ? 'dong_y' : 'tu_choi'); });
    }

    /* Nút luôn có: trang chủ đã đặt sẵn trong theme, trang công cụ thì nằm cùng dòng với đường dẫn ở đầu trang */
    var dau = $('.bai-dau'), dd = dau && $('.duong-dan', dau);
    if (!nha && dd) { var h = d.createElement('div'); h.className = 'mh-hang'; dau.insertBefore(h, dau.firstChild); h.appendChild(dd); h.insertAdjacentHTML('beforeend', nut + ' mh-nut">Thêm ra màn hình</button>'); }
    $$('.mh-nut').forEach(function (b) { b.onclick = them; });

    /* Lời mời: chỉ hiện khi đã xem đủ 45 giây (không tính lúc trang bị che) và đã cuộn hoặc bấm. Đã trả lời thì 30 ngày sau mới hỏi lại. */
    var moi = null, giay = 0, dung = false, can = window.MH_GIAY || 45;
    function dongMoi() { if (moi) { moi.remove(); moi = null; } }
    if (trongApp || slug === 'van-khan' || Date.now() - (nho().hoi || 0) < 30 * NGAY) return;
    ['scroll', 'pointerdown', 'keydown'].forEach(function (s) { window.addEventListener(s, function () { dung = true; }, { passive: true, once: true }); });
    var nhip = setInterval(function () {
      if (d.hidden || ++giay < can || !dung) return;
      if (!cho && !ip && !an) return giay > can + 600 && clearInterval(nhip); // máy tính không cài được thì không mời
      if ($('dialog[open]') || $('.ml-the:not([hidden])') || /^(INPUT|SELECT|TEXTAREA)$/.test((d.activeElement || {}).tagName)) return;
      clearInterval(nhip); if (Date.now() - (nho().hoi || 0) < 30 * NGAY) return;
      moi = d.createElement('section'); moi.className = 'mh-moi'; moi.setAttribute('aria-label', 'Thêm ra màn hình');
      moi.innerHTML = '<img src="' + hinh + '" alt="" width="52" height="52"><p role="status">' + (nha ? 'Để Lịch Xưa ngoài màn hình, sáng ra chạm một cái là thấy ngày.' : 'Để “' + ten + '” ngoài màn hình, lần sau chạm một cái là mở.') + '</p><div class="hang">' + nut + ' chinh mh-them">' + (cho ? 'Thêm ngay' : 'Xem cách thêm') + '</button>' + nut + ' mh-sau">Để sau</button></div>';
      d.body.appendChild(moi); dem('hien_loi_moi');
      $('.mh-them', moi).onclick = them; $('.mh-sau', moi).onclick = function () { ghi('hoi', Date.now()); dongMoi(); dem('de_sau'); };
    }, 1000);
  }
