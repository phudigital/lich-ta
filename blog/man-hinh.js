
  /* ===== Ứng dụng Lịch Xưa (app.lichxua.com) =====
     manHinh(): trên web, một dòng "Ứng dụng Lịch Xưa" cuối thẻ của ông đồ góc phải (doc-bai.js dựng thẻ trước), bấm mới hiện cách cài. caiApp(): nút Cài vào máy trong chính ứng dụng.
     Tệp cài cũ của từng trang (cong-cu/cai-dat.mjs) vẫn giữ trong <head> để icon khách đã thêm từ trước chạy tiếp. */
  var UD = 'https://app.lichxua.com';
  function mayGi() {
    var ua = navigator.userAgent, ip = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
    return { ip: ip, an: /Android/.test(ua), trongApp: /FBAN|FBAV|FB_IAB|Instagram|Zalo|TikTok|musical_ly|Bytedance|\bLine\//i.test(ua), cao: /Firefox/.test(ua) && !/Android/.test(ua) && !ip, safari: /Macintosh/.test(ua) && !ip && !/Chrome|Firefox/.test(ua) };
  }
  function daCai() {
    function mo(kieu) { return window.matchMedia && matchMedia('(display-mode:' + kieu + ')').matches; }
    var co = navigator.standalone || mo('standalone') || mo('minimal-ui') || mo('fullscreen'); if (co) d.documentElement.classList.add('da-cai'); return co;
  }
  /* Các bước cài khi đã đứng trong ứng dụng, theo từng máy */
  function buocCai() {
    var m = mayGi(), CHIA = '<svg class="mh-hinh" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V3M8 7l4-4 4 4M7 10H5v11h14V10h-2"/></svg>', CHAM = '<svg class="mh-hinh" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5h.01M12 12h.01M12 19h.01"/></svg>';
    if (m.ip) return ['Bấm nút <b>Chia sẻ</b> ' + CHIA + ', không thấy thì bấm <b>•••</b> trước', 'Chọn <b>Thêm vào MH chính</b>, rồi bấm <b>Thêm</b>'];
    if (m.safari) return ['Trên thanh menu, bấm <b>Tệp</b>', 'Chọn <b>Thêm vào Dock</b>, rồi bấm <b>Thêm</b>'];
    if (m.cao) return ['Firefox trên máy tính chưa cài được. Bạn mở trang này bằng Chrome, Edge hoặc Cốc Cốc'];
    if (m.an) return ['Bấm dấu ba chấm ' + CHAM + ' ở góc trình duyệt', 'Chọn <b>Cài đặt ứng dụng</b> hoặc <b>Thêm vào màn hình chính</b>'];
    return ['Bấm biểu tượng cài đặt ở cuối thanh địa chỉ, hoặc dấu ba chấm ' + CHAM + ' ở góc trình duyệt', 'Chọn <b>Cài đặt</b>. Đã cài rồi thì chọn <b>Mở trong ứng dụng</b>'];
  }
  function cacBuoc(l) { return '<ol>' + l.map(function (x) { return '<li>' + x + '.</li>'; }).join('') + '</ol>'; }

  function manHinh() {
    var man = $('link[rel="manifest"]'), the = $('.nn-do');
    window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); }); // không để trình duyệt mời cài riêng từng trang
    if (daCai() || !the) return;
    var slug = (/([\w-]+)\.webmanifest/.exec(man ? man.getAttribute('href') : '') || [])[1] || 'trang-chu', link = UD + (slug === 'trang-chu' || slug === 'xin-chu-ong-do' ? '/' : '/p/' + slug + '.html'), m = mayGi();
    function dem(viec) { if (window.gtag) gtag('event', 'ung_dung', { viec: viec, cong_cu: slug }); }
    var o = d.createElement('details'); o.className = 'mh-gon'; o.innerHTML = '<summary><img src="' + GOC + 'cai/trang-chu-180.png" alt="" width="28" height="28" loading="lazy"><span>Ứng dụng Lịch Xưa</span></summary>'; the.appendChild(o);
    var mo = '<a href="' + link + '" target="_blank" rel="noopener">Mở ứng dụng</a>', b = d.createElement('section'); b.className = 'mh-cach';
    b.innerHTML = '<p>Mở cửa sổ riêng, không có mạng vẫn xem được.</p>' + (m.trongApp ? cacBuoc([nut + ' mh-chep">Chép link ứng dụng</button>', 'Mở <b>' + (m.ip ? 'Safari' : 'Chrome') + '</b>, dán vào thanh địa chỉ']) : cacBuoc([mo].concat(m.ip || m.safari || m.cao ? buocCai() : ['Bấm <b>Cài vào máy</b> ở góc trên'])));
    o.appendChild(b); o.addEventListener('toggle', function () { if (o.open) { the.scrollTop = the.scrollHeight; dem('xem_cach'); } });
    var c = $('.mh-chep', b), a = $('a', b); if (c) c.onclick = function () { chep(c, link); dem('chep_link'); }; if (a) a.addEventListener('click', function () { dem('mo_ung_dung'); });
  }

  /* Trong ứng dụng: trình duyệt cho cài thì bấm là hỏi ngay, không thì chỉ cách làm */
  function caiApp() {
    var b = $('.ud-cai'), o = $('.ud-cach'), cho = null; if (!b || daCai()) return;
    window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); cho = e; o.hidden = true; b.setAttribute('aria-expanded', false); });
    window.addEventListener('appinstalled', function () { d.documentElement.classList.add('da-cai'); o.hidden = true; });
    b.onclick = function () {
      if (cho) { var p = cho; cho = null; p.prompt(); return; }
      if (!o.innerHTML) o.innerHTML = cacBuoc(buocCai()); o.hidden = !o.hidden; b.setAttribute('aria-expanded', !o.hidden);
    };
  }
