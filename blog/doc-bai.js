  /* ===== Đọc bài: mục lục, cột bên theo bài, nút nhanh tới các kênh, hộp mời theo dõi giữa bài (nguon/doc-bai.css) =====
     Ghép vào giao-dien.js ở dấu CONG_CU_THEM. Nội dung bài trên Blogger không phải sửa; không có đoạn này thì bài vẫn đọc bình thường. */
  /* Đường gửi tin về bot (bot-telegram/bao-loi.js), dùng cho form Báo lỗi. Mỗi lần gửi cần một phiếu: xin lúc mở form, dùng một lần,
     bot chỉ nhận phiếu cũ hơn 3 giây nên người gửi quá nhanh thì chờ thêm chút; phiếu hỏng thì tự xin lại một lần. */
  function duongGui(duong) {
    var phieu = null, khoa = '';
    function goi(u, o) {
      var hen = window.AbortController && new AbortController(), cho = setTimeout(function () { if (hen) hen.abort(); }, 15000); o = o || {}; if (hen) o.signal = hen.signal;
      return fetch('https://lichxua-bot.phudigital.workers.dev' + u, o).then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok) throw { ma: r.status, loi: j.loi }; return j; }); }).then(function (j) { clearTimeout(cho); return j; }, function (e) { clearTimeout(cho); throw e; });
    }
    function xin() { return phieu = goi('/phieu').then(function (j) { khoa = j.khoa || ''; return { ma: j.phieu, luc: Date.now() }; }).catch(function (e) { phieu = null; throw e; }); }
    function gui(t, con) {
      return (phieu || xin()).then(function (x) {
        var tuoi = Date.now() - x.luc; phieu = null; if (tuoi > 6e6) throw { loi: 'phieu' };
        return new Promise(function (r) { setTimeout(r, Math.max(0, 3500 - tuoi)); }).then(function () { t.phieu = x.ma; return goi(duong, { method: 'POST', body: JSON.stringify(t) }); });
      }).catch(function (e) { if (e && e.loi === 'phieu' && con) return gui(t, 0); throw e; });
    }
    return { mo: function () { return (phieu || xin()).then(function () { return khoa; }, function () { return ''; }); }, gui: function (t) { return gui(t, 1); } };
  }
  function loiGui(e) { return { nhieu: 'Hôm nay ông nhận hơi nhiều tin rồi. Bạn gửi lại sau một giờ nhé.', link: 'Tin có nhiều link quá. Bạn bớt còn một hai link rồi gửi lại nhé.', ngan: 'Bạn ghi rõ thêm một chút giúp ông nhé.' }[e && e.loi]; }
  /* Báo lỗi: chữ nhỏ dưới chân ông đồ mở form, gửi tới bot Telegram (bot-telegram/bao-loi.js), bot nhắn vào nhóm Telegram.
     Gửi kèm địa chỉ trang và loại máy; không gửi phần sau dấu # vì chỗ đó có thể là ngày sinh, số điện thoại người ta vừa tra. */
  function baoLoi() {
    var bang = $('.bl-bang');
    if (!bang) {
      bang = d.createElement('dialog'); bang.className = 'mh-bang bl-bang'; bang.setAttribute('aria-labelledby', 'bl-tua'); d.body.appendChild(bang);
      bang.innerHTML = '<form class="mh-than"><h2 id="bl-tua">Báo lỗi cho ông Đồ</h2><label for="bl-loi">Trang này sai hoặc hỏng chỗ nào?</label><textarea id="bl-loi" name="loi" rows="4" maxlength="1500" required></textarea>' +
        '<label for="bl-lien">Zalo hoặc email <span>(nếu bạn muốn được trả lời)</span></label><input id="bl-lien" name="lien" maxlength="120" autocomplete="off"><input class="bl-bay" name="web" tabindex="-1" autocomplete="off" aria-hidden="true">' +
        '<p class="bl-ghi">Gửi kèm địa chỉ trang đang mở và loại máy để dễ tìm lỗi.</p><p class="bl-kq" role="status"></p><div class="hang">' + nut + ' bl-dong">Đóng</button><button type="submit" class="nut chinh bl-gui">Gửi báo lỗi</button></div></form>' +
        '<div class="mh-than bl-xong" hidden><h2 tabindex="-1">Đã gửi, cảm ơn bạn!</h2><p>Ông Đồ đã nhận được và sẽ xem lại chỗ này.</p><div class="hang">' + nut + ' chinh bl-dong">Đóng</button></div></div>';
      var f = $('form', bang), xong = $('.bl-xong', bang), kq = $('.bl-kq', bang), gui = $('.bl-gui', bang), o = f.elements; bang.duong = duongGui('/bao-loi');
      $$('.bl-dong', bang).forEach(function (b) { b.onclick = function () { bang.close(); }; });
      bang.addEventListener('close', function () { if (!xong.hidden) { xong.hidden = true; f.hidden = false; o.loi.value = ''; } kq.textContent = ''; });
      f.addEventListener('submit', function (e) {
        e.preventDefault(); if (gui.disabled) return; if (o.loi.value.trim().length < 5) { kq.textContent = 'Bạn ghi rõ thêm một chút giúp ông nhé.'; return o.loi.focus(); }
        var q = new URLSearchParams(location.search); Array.from(q.keys()).forEach(function (k) { if (/^(utm_|fbclid|gclid|m$)/.test(k)) q.delete(k); }); q = q.toString();
        var may = /\(([^)]*)\)/.exec(navigator.userAgent), tr = /(Edg|OPR|SamsungBrowser|coc_coc_browser|Zalo|FBAV|Firefox|FxiOS|CriOS|Chrome|Version)[/ ]([\d.]+)/.exec(navigator.userAgent);
        gui.disabled = true; gui.textContent = 'Đang gửi…'; kq.textContent = '';
        bang.duong.gui({ loi: o.loi.value, lien: o.lien.value, web: o.web.value, trang: location.pathname + (q ? '?' + q : ''), ten: d.title.replace(/ \| Lịch Xưa$/, ''), may: [may && may[1], tr && tr[1].replace('Version', 'Safari') + ' ' + tr[2], 'màn ' + innerWidth + '×' + innerHeight].filter(Boolean).join(' · ') })
          .then(function () { f.hidden = true; xong.hidden = false; $('h2', xong).focus(); if (window.gtag) gtag('event', 'bao_loi'); })
          .catch(function (m) { kq.innerHTML = loiGui(m) || 'Chưa gửi được. Bạn thử lại, hoặc nhắn qua <a href="/p/lien-he.html" target="_blank">trang Liên hệ</a>. Chữ bạn viết vẫn còn đây.'; })
          .then(function () { gui.disabled = false; gui.textContent = 'Gửi báo lỗi'; });
      });
    }
    bang.duong.mo(); if (bang.showModal) bang.showModal(); else bang.setAttribute('open', '');
  }
  /* Thư tuần: ô ghi email ở chân trang và cuối bài, gửi tới bot-telegram/ban-tin.js, bot ghi vào SendFox. Không có máy chủ thì chỉ báo lỗi, trang vẫn chạy. */
  /* Turnstile của Cloudflare: chỉ tải khi bot gửi kèm khoá ở /phieu, tức là chủ web đã bật. Người thật thường không thấy gì. */
  var tsTai = null;
  function taiTs() {
    return tsTai = tsTai || new Promise(function (r, hong) {
      var s = d.createElement('script'); s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'; s.async = true;
      s.onload = function () { window.turnstile ? turnstile.ready(function () { r(window.turnstile); }) : hong({ loi: 'nguoi' }); }; s.onerror = function () { tsTai = null; hong({ loi: 'nguoi' }); }; d.head.appendChild(s);
    });
  }
  function nguoiThat(cho) { // trả về { ma(khoa): lời hứa có mã, lai(): xin mã mới sau mỗi lần gửi }
    var id = null, ma = '', doi = null;
    function dung(khoa) {
      return taiTs().then(function (T) {
        if (id === null) id = T.render(cho, { sitekey: khoa, action: 'ban_tin', language: 'vi', appearance: 'interaction-only', callback: function (x) { ma = x; if (doi) doi(x); }, 'expired-callback': function () { ma = ''; }, 'error-callback': function () { ma = ''; return true; } });
      });
    }
    return {
      dung: dung,
      ma: function (khoa) { return !khoa ? Promise.resolve('') : dung(khoa).then(function () { return ma || new Promise(function (r, hong) { var h = setTimeout(function () { hong({ loi: 'nguoi' }); }, 30000); doi = function (x) { clearTimeout(h); doi = null; r(x); }; }); }); },
      lai: function () { ma = ''; if (id !== null) turnstile.reset(id); }
    };
  }
  function oThu(cho, xongThi) {
    var o = d.createElement('form'), id = 'thu-' + cho, tay = 0; o.className = 'o-thu thu-' + cho; o.noValidate = true;
    o.innerHTML = '<label for="' + id + '"><b>Nhận thư tuần của ông Đồ</b><span>Tối Chủ nhật có ngày tốt, rằm, mùng 1 của tuần tới.</span></label><div><input id="' + id + '" name="thu" type="email" inputmode="email" autocomplete="email" maxlength="120" placeholder="Email của bạn" required><button type="submit">Nhận thư</button></div><p class="ot-ts"></p>' +
      '<input class="ot-bay" name="web" tabindex="-1" autocomplete="off" aria-hidden="true"><p class="ot-kq" role="status">Muốn thôi thì bấm huỷ ở cuối thư. <a href="' + (($('.ao-giua nav a[href*="bao-mat"]') || {}).href || '/p/chinh-sach-bao-mat.html') + '">Bảo mật</a></p>';
    var duong = duongGui('/ban-tin'), e = o.elements, kq = $('.ot-kq', o), nutGui = $('button', o), ts = nguoiThat($('.ot-ts', o));
    ['pointerdown', 'keydown', 'input'].forEach(function (k) { o.addEventListener(k, function (ev) { if (ev.isTrusted) tay = 1; }); }); // tool điền thẳng bằng mã thì không có dấu này
    e.thu.addEventListener('focus', function () { duong.mo().then(function (k) { if (k) ts.dung(k).catch(function () {}); }); });
    o.addEventListener('submit', function (ev) {
      ev.preventDefault(); if (nutGui.disabled) return; var thu = e.thu.value.trim(); if (!/^[^\s@,;<>]+@[^\s@,;<>]+\.[a-z]{2,}$/i.test(thu)) { kq.textContent = 'Bạn xem lại địa chỉ email giúp ông nhé.'; return e.thu.focus(); }
      nutGui.disabled = true; nutGui.textContent = 'Đang ghi…'; kq.textContent = '';
      duong.mo().then(ts.ma).then(function (m) { return duong.gui({ thu: thu, web: e.web.value, nguoi: tay, ts: m }); }).then(function () {
        var gm = /@(gmail|googlemail)\.com$/i.test(thu);
        o.classList.add('xong'); kq.innerHTML = '<b>Còn một bước nữa.</b> Bạn mở hộp thư, bấm nút xác nhận trong thư vừa gửi tới. Thư có thể viết bằng tiếng Anh, do SendFox gửi giúp ông. Chưa thấy thì tìm trong mục Thư rác.' + (gm ? ' <a href="https://mail.google.com/" target="_blank" rel="noopener">Mở Gmail</a>' : '');
        try { localStorage.setItem('xn-thu', '1'); } catch (x) {} if (window.gtag) gtag('event', 'nhan_thu', { cho: cho }); if (xongThi) xongThi();
      }).catch(function (m) { kq.textContent = { nhieu: 'Hôm nay ông ghi hơi nhiều rồi. Bạn thử lại sau một giờ nhé.', thu: 'Bạn xem lại địa chỉ email giúp ông nhé.', tam: 'Ông không gửi được tới hộp thư dùng một lần. Bạn ghi email hay dùng nhé.', nguoi: 'Chưa kiểm được bạn là người thật. Bạn tải lại trang rồi thử lần nữa nhé.' }[m && m.loi] || 'Chưa ghi được. Bạn thử lại sau ít phút nhé.'; })
        .then(function () { ts.lai(); nutGui.disabled = false; nutGui.textContent = 'Nhận thư'; });
    });
    return o;
  }
  function nhanThu() {
    var B = d.body.classList, chan = $('.ao-giua .mxh'), chiaO = $('.chia'), da = 0, khan = $('#than-bai .khan'); if (/lien-he/.test(location.pathname)) return; try { da = localStorage.getItem('xn-thu'); } catch (e) {}
    if (chan) chan.insertAdjacentElement('afterend', oThu('chan'));
    if (!da && chiaO && B.contains('trang-bai') && !khan) chiaO.insertAdjacentElement('afterend', oThu('bai'));
    if (!da && !khan && (B.contains('trang-bai') || location.pathname === '/')) moiThu();
  }
  /* Lời mời tự hiện, chỉ ở bài viết và trang chủ: người đọc đã ở lại 35 giây và đi quá nửa trang mới hiện, không che màn hình, không giành con trỏ.
     Đóng thì nghỉ 30 ngày; đã đăng ký thì thôi hẳn. Không hiện khi đang gõ, đang mở bảng khác hoặc ô thư trong trang đã ở trước mắt. */
  function moiThu() {
    var nghi = 0; try { nghi = +localStorage.getItem('xn-thu-nghi') || 0; } catch (e) {} if (Date.now() < nghi) return;
    var dau = Date.now(), cho = setInterval(xet, 2000);
    function thay(o) { var r = o.getBoundingClientRect(); return r.width && r.top < innerHeight && r.bottom > 0; }
    function xet() {
      var c = d.documentElement; if (d.hidden || Date.now() - dau < 35000 || (scrollY + innerHeight) / c.scrollHeight < .5) return;
      if (/^(INPUT|TEXTAREA|SELECT)$/.test((d.activeElement || {}).tagName) || $('dialog[open],.mh-moi,.ml-the:not([hidden]),.dieu-huong.mo,.nn-do:not([hidden]),.nn-bang:not([hidden])') || $$('.o-thu,.moi-theo').some(thay)) return;
      clearInterval(cho); hien();
    }
    function hien() {
      var m = d.createElement('aside'); m.className = 'moi-thu'; m.setAttribute('aria-label', 'Nhận thư tuần');
      function dong() { try { localStorage.setItem('xn-thu-nghi', Date.now() + 30 * 864e5); } catch (e) {} m.remove(); d.removeEventListener('keydown', phim); }
      function phim(e) { if (e.key === 'Escape') dong(); }
      m.innerHTML = '<img alt="" src="' + GOC + 'tranh/canh/ong-do-noi.svg" width="72" height="84" decoding="async"><button type="button" class="mt-dong" aria-label="Đóng lời mời">×</button>';
      m.appendChild(oThu('moi')); $('.mt-dong', m).onclick = dong; d.addEventListener('keydown', phim); d.body.appendChild(m); if (window.gtag) gtag('event', 'moi_thu');
    }
  }
  /* Bảng Danh mục trên điện thoại: thêm hình khắc trước tên mục, thêm lối Hôm nay cho đủ tám ô, đánh dấu trang đang xem */
  function bangMuc() {
    var nv = $('.dieu-huong'); if (!nv) return;
    var ve = d.createElement('a'); ve.href = '/'; ve.className = 'dh-nay'; ve.textContent = 'Hôm nay'; nv.insertBefore(ve, nv.firstChild);
    var HINH = [['lich-thang', 'lich-thang'], ['doi-ngay', 'doi-ngay'], ['xem-ngay-tot', 'ngay-tot'], ['van-khan', 'van-khan'], ['cong-cu', 'cong-cu'], ['tet-', 'banh-chung']];
    $$('a', nv).forEach(function (a) {
      var h = a === ve ? 'lich-hom-nay' : (HINH.filter(function (x) { return a.pathname.indexOf('/p/' + x[0]) === 0; })[0] || ['', 'chuyen-lang'])[1];
      a.insertAdjacentHTML('afterbegin', '<img alt="" src="' + GOC + 'tranh/icon/' + h + '.svg" width="48" height="48" loading="lazy" decoding="async">');
      if (a.pathname === location.pathname) a.setAttribute('aria-current', 'page');
    });
  }
  function docBai() {
    var B = d.body.classList, laBai = B.contains('trang-bai'), laTrang = B.contains('trang-tinh'), than = $('#than-bai'), cot = $('.co-cot'), ben = $('.cot-ben'), slug = location.pathname.replace(/.*\/|\.html$/g, '');
    var KENH = {
      yt: ['YouTube', 'youtube', 'https://www.youtube.com/@LichXua?sub_confirmation=1', 'Đăng ký kênh'],
      fb: ['Facebook', 'facebook', 'https://www.facebook.com/LichXua/', 'Theo dõi trang'],
      tt: ['TikTok', 'tiktok', 'https://www.tiktok.com/@lichxua', 'Theo dõi'],
      bot: ['Bot tra lịch', 'bot', 'https://t.me/lichxua_bot', 'Mở bot'],
      tg: ['Kênh Telegram', 'telegram', 'https://t.me/lichxua', 'Vào kênh'],
      ig: ['Instagram', 'instagram', 'https://www.instagram.com/lichxua/', 'Theo dõi'],
      th: ['Threads', 'threads', 'https://www.threads.com/@lichxua', 'Theo dõi'],
      gg: ['Đánh giá Google', 'danh-gia', 'https://g.page/r/CY6WSSNwnFKdEBI/review', 'Viết đánh giá']
    };
    var THU = ['yt', 'fb', 'tt', 'bot', 'tg', 'ig', 'th', 'gg'];
    function hinh(t, c) { return '<img alt="" src="' + GOC + 'tranh/kenh/' + t + '.svg" width="' + c + '" height="' + c + '" loading="lazy" decoding="async">'; }
    function lk(k, lop, trong_, cho) { return '<a class="' + lop + '" href="' + KENH[k][2] + '" target="_blank" rel="' + (k === 'gg' ? '' : 'me ') + 'noopener"' + (/moi-nut/.test(lop) ? ' aria-label="' + KENH[k][3] + ', ' + KENH[k][0] + '"' : '') + ' data-kenh="' + k + '" data-cho="' + cho + '">' + trong_ + '</a>'; }
    /* Kênh đã bấm thì lần sau nhường chỗ cho kênh khác (chỉ nhớ trên máy người đọc) */
    var da = []; try { da = JSON.parse(localStorage.getItem('xn-theo')) || []; } catch (e) {}
    d.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[data-kenh]'); if (!a) return;
      if (da.indexOf(a.dataset.kenh) < 0) { da.push(a.dataset.kenh); try { localStorage.setItem('xn-theo', JSON.stringify(da)); } catch (x) {} }
      if (window.gtag) gtag('event', a.dataset.kenh === 'gg' ? 'danh_gia' : 'theo_doi', { kenh: KENH[a.dataset.kenh][0], cho: a.dataset.cho });
    });

    /* ---- Các mục trong bài ---- */
    var muc = than ? $$('#than-bai>h2').filter(function (h) { return h.textContent.trim() && h.offsetParent; }) : [];
    muc.forEach(function (h, i) { if (!h.id) h.id = 'muc-' + (i + 1); });
    function danhSachMuc() { var o = d.createElement('ol'); muc.forEach(function (h) { var l = d.createElement('li'), a = d.createElement('a'); a.href = '#' + h.id; a.textContent = h.textContent.trim(); l.appendChild(a); o.appendChild(l); }); return o; }
    var coMuc = muc.length >= 4, dsMuc = [];
    if (laBai && coMuc && !$('.kb-muc-luc', than)) {
      var trong_ = d.createElement('nav'); trong_.className = 'kb kb-muc-luc'; trong_.setAttribute('aria-label', 'Mục lục'); trong_.innerHTML = '<p class="kb-ten">Trong bài này</p>'; trong_.appendChild(danhSachMuc()); than.insertBefore(trong_, muc[0]);
    }

    /* ---- Cột bên: tờ lịch hôm nay, sắp tới, đọc nhiều, quanh làng; dưới cùng là đồ nghề hợp nhóm bài và chuyện kèm tranh, hai khối này đi theo người đọc tới hết bài.
       Trang giới thiệu, điều khoản…: theme đã gắn lớp khong-cot (theme/khung.xml) nên không có cột. ---- */
    var DO = {
      'xem-ngay-tot': ['ngay-tot', 'Xem ngày tốt'], 'ngay-hop-tuoi': ['hop-ngay', 'Ngày hợp tuổi'], 'doi-ngay-am-duong': ['doi-ngay', 'Đổi ngày âm dương'], 'gio-hoang-dao-hom-nay': ['gio-tot', 'Giờ hoàng đạo'], 'lich-thang': ['lich-thang', 'Lịch tháng'],
      'tra-nam-sinh': ['nam-sinh', 'Tra năm sinh'], 'xem-tuoi-hop-nhau': ['hop-tuoi', 'Tuổi hợp nhau'], 'sao-han-2027': ['sao-han', 'Sao hạn 2027'], 'thuoc-lo-ban': ['thuoc-lo-ban', 'Thước Lỗ Ban'], 'huong-nha-theo-tuoi': ['huong-nha', 'Hướng nhà'],
      'tinh-ngay-gio': ['ngay-gio', 'Tính ngày giỗ'], 'van-khan': ['van-khan', 'Văn khấn'], 'dem-nguoc': ['dem-nguoc', 'Đếm ngược'], 'tet-2027': ['dem-tet', 'Tết 2027'], 'xong-dat-2027': ['xong-dat', 'Tuổi xông đất'], 'vong-quay-may-man': ['vong-quay', 'Vòng quay may mắn']
    };
    var HOP = {
      khan: ['van-khan', 'tinh-ngay-gio', 'doi-ngay-am-duong', 'gio-hoang-dao-hom-nay'], tet: ['tet-2027', 'xong-dat-2027', 'bot', 'van-khan'], viec: ['xem-ngay-tot', 'ngay-hop-tuoi', 'gio-hoang-dao-hom-nay', 'lich-thang'], le: ['lich-thang', 'doi-ngay-am-duong', 'van-khan', 'dem-nguoc'],
      hoc: ['tra-nam-sinh', 'doi-ngay-am-duong', 'gio-hoang-dao-hom-nay', 'lich-thang'], nep: ['thuoc-lo-ban', 'huong-nha-theo-tuoi', 'xem-ngay-tot', 'tinh-ngay-gio'], hoi: ['vong-quay-may-man', 'bot', 'dem-nguoc', 'lich-thang'], tuoi: ['tra-nam-sinh', 'xem-tuoi-hop-nhau', 'sao-han-2027', 'ngay-hop-tuoi'],
      chung: ['lich-thang', 'xem-ngay-tot', 'bot', 'tra-nam-sinh']
    };
    /* Một ô đồ nghề; 'bot' là ô hỏi thẳng @lichxua_bot */
    function oDo(t, c, cho) { return t === 'bot' ? lk('bot', 'o-bot', hinh('bot', c) + 'Hỏi qua Telegram', cho) : '<a href="/p/' + t + '.html"><img alt="" src="' + GOC + 'tranh/icon/' + DO[t][0] + '.svg" width="' + c + '" height="' + c + '" loading="lazy" decoding="async">' + DO[t][1] + '</a>'; }
    var nhom = laTrang || (cot && cot.querySelector('.nhom-tuoi')) ? (/nhom-(\w+)/.exec((cot && $('.bai', cot) || {}).className) || [])[1] : (window.LANG_DAN || [])[1], khan_ = nhom === 'khan' || !!$('#than-bai .khan');
    if (nhom === 'hoi' && laTrang) nhom = 'chung';
    if (/thuoc-lo|huong-nha|huyen-khong|lap-cuc/.test(slug)) nhom = 'nep'; else if (/bat-tu|la-so|menh-ly|gieo-que/.test(slug)) nhom = 'tuoi';
    var ke = d.createElement('nav'), gon = function () {};
    if (ben && (laBai || laTrang) && !cot.classList.contains('khong-cot')) {
      var di = d.createElement('div'), theo = d.createElement('div'); di.className = 'cb-di'; theo.className = 'cb-theo'; di.appendChild(theo);
      var doNghe = d.createElement('nav'); doNghe.className = 'cb-hop'; doNghe.setAttribute('aria-label', 'Công cụ hợp với bài');
      doNghe.innerHTML = '<p><b>' + (khan_ ? 'Việc cần tra thêm' : laTrang ? 'Đồ nghề dùng kèm' : 'Đồ nghề hợp chuyện này') + '</b></p><div>' + (HOP[nhom] || HOP.chung).filter(function (t) { return t !== slug; }).slice(0, 4).map(function (t) { return oDo(t, 44, 'cot-ben'); }).join('') + '</div>';
      theo.appendChild(doNghe); ke.className = 'cb-ke'; theo.appendChild(ke); ben.appendChild(di);
      /* Cột không được dài hơn bài: bài ngắn thì cất dần từ cuối (quanh làng, chuyện kèm tranh, đọc nhiều, sắp tới); tờ lịch và đồ nghề luôn còn */
      gon = function () {
        var k = [$('.cb-lang', ben), ke, $('.section,.widget.PopularPosts', ben), $('.cb-sap', ben)].filter(Boolean), l; k.forEach(function (x) { x.classList.remove('cat'); });
        if (innerWidth < 900) return;
        l = [$('[data-xn="to-nho"]', ben), doNghe].filter(Boolean).concat(k);
        var cao = $('.bai', cot).offsetHeight, tong = function () { return l.reduce(function (s, x) { return s + (x.offsetHeight ? x.offsetHeight + 32 : 0); }, 0); };
        k.forEach(function (x) { if (tong() > cao) x.classList.add('cat'); });
      };
      gon(); addEventListener('load', gon); var rong_ = innerWidth; addEventListener('resize', function () { if (innerWidth !== rong_) { rong_ = innerWidth; gon(); } });
    }

    /* ---- Nút nhanh. Kênh: icon trần bám mép phải, trên màn hình hẹp thì nép nửa hình vào lề để không che chữ, chạm hay kéo ngược lên thì ló ra.
       Mục lục: một dòng ngang ở góc dưới bên trái. ---- */
    var nut = d.createElement('div'); nut.className = 'nn';
    nut.innerHTML = '<nav class="nn-ray" aria-label="Các kênh của Lịch Xưa">' + Object.keys(KENH).sort(function (a, b) { return THU.indexOf(a) - THU.indexOf(b); }).map(function (k, i) { return lk(k, 'nn-kenh' + (i > 3 ? ' nn-an' : ''), hinh(KENH[k][1], 36) + '<span>' + KENH[k][0] + '</span>', 'nut-nhanh'); }).join('') +
      '<button type="button" class="nn-kenh nn-them" aria-expanded="false" aria-label="Thêm kênh">' + hinh('them', 30) + hinh('khep', 30) + '</button></nav>' +
      (coMuc ? '<button type="button" class="nn-muc" aria-expanded="false" aria-controls="nn-muc">' + hinh('muc-luc', 26) + '<span>Mục lục</span><small></small></button><section class="nn-bang" id="nn-muc" hidden aria-label="Mục lục"><header><b>Mục lục</b><button type="button" class="nn-dong">Đóng</button></header></section>' : '');
    /* Ông đồ ở góc: thẻ tám công cụ, mấy cái đầu hợp với bài đang đọc, còn lại là đồ hay dùng; ô thứ chín là hỏi bot Telegram */
    var doTay = (HOP[nhom] || HOP.chung).concat(['xem-ngay-tot', 'doi-ngay-am-duong', 'tra-nam-sinh', 'van-khan', 'ngay-hop-tuoi', 'xem-tuoi-hop-nhau', 'tinh-ngay-gio', 'thuoc-lo-ban', 'lich-thang', 'gio-hoang-dao-hom-nay']).filter(function (t, i, l) { return t !== slug && t !== 'bot' && l.indexOf(t) === i; }).slice(0, 8).concat('bot');
    nut.insertAdjacentHTML('beforeend', '<button type="button" class="nn-ong" aria-expanded="false" aria-controls="nn-do" aria-label="Chọn công cụ"><img alt="" src="' + GOC + 'tranh/canh/ong-do-noi.svg" width="469" height="574" decoding="async"><span class="nn-loi" aria-hidden="true"></span></button><button type="button" class="nn-bao">Báo lỗi</button><nav class="nn-do" id="nn-do" hidden aria-label="Chọn công cụ"><b>Bạn cần tra gì nào?</b><div>' +
      doTay.map(function (t) { return oDo(t, 50, 'the-cong-cu'); }).join('') + '</div><a class="nn-ca" href="/p/cong-cu.html">Mở cả tủ đồ nghề</a></nav>');
    d.body.appendChild(nut);
    var ong = $('.nn-ong', nut), theDo = $('.nn-do', nut);
    function moDo(v, tra) { if (theDo.hidden === !v) return; theDo.hidden = !v; ong.setAttribute('aria-expanded', v); nut.classList.toggle('do-mo', v); if (v) nut.classList.remove('lanh'); else if (tra) ong.focus(); }
    ong.onclick = function () { moDo(theDo.hidden); }; $('.nn-bao', nut).onclick = function () { moDo(false); baoLoi(); };
    /* Câu ông nói: hiện 4,2 giây, nghỉ 2,8 giây, cùng nhịp với hình ong-do-noi.svg */
    var loi = $('.nn-loi', ong), amNay = XN.sangAm(H.d, H.m, H.y), CAU = ['Bạn cần tra gì?', 'Hôm nay ' + amNay.d + '/' + amNay.m + ' âm', 'Chọn ngày tốt nhé!', 'Xem tuổi hợp không?', 'Tìm bài văn khấn?', 'Chạm vào ông nhé!'], luot = 0;
    function noi() { if (d.hidden) return; loi.textContent = CAU[luot++ % CAU.length]; loi.classList.add('hien'); setTimeout(function () { loi.classList.remove('hien'); }, 4200); }
    noi(); setInterval(noi, 7000);
    var ray = $('.nn-ray', nut), them = $('.nn-them', nut), bm = $('#nn-muc', nut), nutMuc = $('.nn-muc', nut), henNep = 0;
    function moRay(v) { ray.classList.remove('nep'); ray.classList.toggle('mo', v); them.setAttribute('aria-expanded', v); them.setAttribute('aria-label', v ? 'Khép lại' : 'Thêm kênh'); if (!v) lo(2500); }
    function nep() { if (!ray.classList.contains('mo') && !ray.contains(d.activeElement)) ray.classList.add('nep'); }
    function lo(ms) { ray.classList.remove('nep'); clearTimeout(henNep); henNep = setTimeout(nep, ms); }
    lo(3500);
    /* Đang nép thì lần chạm đầu chỉ gọi thanh icon ra, tránh bấm nhầm lúc lướt */
    var dangNep = false; ray.addEventListener('pointerdown', function () { dangNep = ray.classList.contains('nep') && innerWidth < 1240; }, true);
    ray.addEventListener('click', function (e) { if (dangNep) { dangNep = false; e.preventDefault(); e.stopPropagation(); lo(5000); if (d.activeElement) d.activeElement.blur(); } }, true);
    ray.addEventListener('focusin', function (e) { if (e.target.matches(':focus-visible')) lo(5000); });
    them.onclick = function () { moRay(!ray.classList.contains('mo')); them.blur(); };
    function dong(tra) { if (!bm || bm.hidden) return; bm.hidden = true; nutMuc.setAttribute('aria-expanded', 'false'); if (tra) nutMuc.focus(); }
    if (coMuc) {
      bm.appendChild(danhSachMuc()); dsMuc.push(bm); var len = d.createElement('a'); len.className = 'nn-len'; len.href = '#'; len.textContent = 'Lên đầu trang'; len.onclick = function (e) { e.preventDefault(); scrollTo(0, 0); }; bm.appendChild(len);
      nutMuc.onclick = function () { if (!bm.hidden) return dong(); bm.hidden = false; nutMuc.setAttribute('aria-expanded', 'true'); var o = $('[aria-current]', bm); if (o) bm.scrollTop = o.offsetTop - 120; };
      bm.addEventListener('click', function (e) { if (e.target.closest('.nn-dong')) dong(true); else if (e.target.closest('a')) dong(); });
    }
    d.addEventListener('keydown', function (e) { if (e.key === 'Escape') { dong(true); moDo(false, true); if (ray.classList.contains('mo')) moRay(false); } });
    d.addEventListener('pointerdown', function (e) { if (!theDo.contains(e.target) && !ong.contains(e.target)) moDo(false); if (bm && !bm.contains(e.target) && !nutMuc.contains(e.target)) dong(); if (ray.classList.contains('mo') && !ray.contains(e.target)) moRay(false); });

    /* Cuộn: đánh dấu mục đang đọc; kéo xuống thì thanh icon nép vào lề và nút Mục lục lánh đi, dừng tay thì Mục lục trở lại */
    var cu = scrollY, cho_ = 0, hen = 0, chan = $('.chan-trang'), dangO = -1;
    function xet() {
      cho_ = 0; var y = scrollY, di_ = y - cu; if (Math.abs(di_) > 6) { nut.classList.toggle('lanh', di_ > 0 && !(bm && !bm.hidden) && theDo.hidden); if (di_ > 0) nep(); else lo(3500); cu = y; }
      clearTimeout(hen); hen = setTimeout(function () { nut.classList.remove('lanh'); }, 700);
      nut.classList.toggle('het', !!chan && chan.getBoundingClientRect().top < innerHeight * .75);
      if (!dsMuc.length) return;
      var o = -1; muc.forEach(function (h, i) { if (h.getBoundingClientRect().top < innerHeight * .3) o = i; });
      if (o === dangO) return; dangO = o; if (nutMuc) $('small', nutMuc).textContent = o < 0 ? '' : (o + 1) + '/' + muc.length;
      dsMuc.forEach(function (g) { $$('li a', g).forEach(function (a, i) { if (i === o) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current'); a.classList.toggle('qua', i < o); }); });
    }
    addEventListener('scroll', function () { if (!cho_) cho_ = requestAnimationFrame(xet); }, { passive: true }); xet();

    /* ---- Lối đi tiếp: chọn trong feed những chuyện gần với bài đang đọc (cùng danh mục, trùng chữ trong tiêu đề), kèm tranh. Một chuyện xen giữa bài, bốn chuyện ở cuối trang. ---- */
    if (!than) return;
    var so = 0; slug.split('').forEach(function (c) { so = (so * 31 + c.charCodeAt(0)) % 9973; });
    var anToan = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); };
    var nhanBai = (($('.bai-dau .nhan-bai') || {}).textContent || '').split('|')[0].trim() || { khan: 'Văn khấn', tet: 'Tết 2027', viec: 'Xem ngày', le: 'Lễ tết', hoc: 'Kiến thức lịch', tuoi: 'Kiến thức lịch', nep: 'Nếp nhà' }[nhom] || '';
    function chuyenGan(xong) {
      var BO = ' là gì và của cho có các trong ngày năm 2027 2026 cách một những khi nào thế với theo lịch xưa ', tu = function (t) { return t.toLowerCase().split(/[^0-9a-zà-ỹđ]+/).filter(function (w) { return w.length > 1 && BO.indexOf(' ' + w + ' ') < 0; }); };
      var goc = tu(($('.bai h1') || d).textContent || ''), daCo = $$('a', than).map(function (a) { return a.pathname; });
      function lay(nhan) {
        if (window.FEED_THU) return fetch(window.FEED_THU).then(function (r) { return r.json(); }).then(function (l) { return l.filter(function (b) { return !nhan || b.nhan.indexOf(nhan) >= 0; }); });
        return fetch('/feeds/posts/summary' + (nhan ? '/-/' + encodeURIComponent(nhan) : '') + '?alt=json&max-results=60').then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (j) {
          return (j.feed.entry || []).map(function (e) { var u = (e.link || []).filter(function (x) { return x.rel === 'alternate'; })[0], m = /<!--\s*xn:([\w-]+)/.exec((e.summary || e.content || {}).$t || ''); return { t: e.title.$t, u: u ? u.href : '', slug: m && m[1] }; });
        });
      }
      function loc(l) { return l.filter(function (b) { var a = d.createElement('a'); a.href = b.u; return b.slug && b.u && b.slug !== slug && a.pathname !== location.pathname; }).map(function (b, i) {
        var a = d.createElement('a'); a.href = b.u; var c = tu(b.t); b.d = goc.filter(function (w) { return c.indexOf(w) >= 0; }).length * 3 - (daCo.indexOf(a.pathname) >= 0 ? 2 : 0) + ((so + i * 7) % 10) / 10; return b; }).sort(function (a, b) { return b.d - a.d; }); }
      lay(nhanBai).then(function (l) { l = loc(l); if (l.length >= 5 || !nhanBai) return l; return lay('').then(function (m) { return l.concat(loc(m).filter(function (b) { return !l.some(function (x) { return x.slug === b.slug; }); })); }); }).then(xong).catch(function () { xong([]); });
    }
    function anhNho(b) { return '<img alt="" width="480" height="270" loading="lazy" decoding="async" src="' + GOC.replace(/web\/[^/]+\/$/, '') + 'anh/bai-viet/nho/' + b.slug + '.webp">'; }
    var xenBai = d.createElement('aside'), docTiep = d.createElement('section'), baiO = $('.bai', cot) || than.parentNode; xenBai.className = 'xen-bai'; xenBai.setAttribute('aria-label', 'Chuyện gần với bài này'); docTiep.className = 'doc-tiep';
    if (!/lien-he/.test(slug)) baiO.appendChild(docTiep);
    /* Chỉ tải khi người đọc bắt đầu cuộn; ô giữa bài giữ sẵn chỗ nên chữ không nhảy */
    var taiRoi = 0; function tai() {
      if (taiRoi) return; taiRoi = 1; removeEventListener('scroll', tai);
      chuyenGan(function (l) {
        var giua = xenBai.parentNode && l.shift(); if (giua) xenBai.innerHTML = '<a href="' + anToan(giua.u) + '">' + anhNho(giua) + '<span><small>Đọc tiếp</small><b>' + anToan(giua.t) + '</b></span></a>'; else xenBai.remove();
        if (ke.parentNode && l.length > 6) { ke.setAttribute('aria-label', 'Chuyện nên đọc'); ke.innerHTML = '<p><b>' + (khan_ ? 'Xem thêm' : 'Ông Đồ kể tiếp') + '</b></p>' + l.slice(4, 7).map(function (b) { return '<a href="' + anToan(b.u) + '">' + anhNho(b) + '<b>' + anToan(b.t) + '</b></a>'; }).join(''); gon(); }
        l = l.slice(0, 4); if (l.length < 2) return docTiep.remove(); if (l.length === 3) l.pop();
        docTiep.innerHTML = '<h2>' + (khan_ ? 'Bài khấn và lễ liên quan' : laBai ? 'Chuyện gần với bài này' : 'Đọc thêm trong làng') + '</h2><div>' + l.map(function (b) { return '<a href="' + anToan(b.u) + '">' + anhNho(b) + '<b>' + anToan(b.t) + '</b></a>'; }).join('') + '</div>';
        $$('img', docTiep).concat($$('img', xenBai), $$('img', ke)).forEach(function (i) { i.onerror = function () { i.remove(); }; });
      });
    }
    addEventListener('scroll', tai, { passive: true }); setTimeout(tai, 6000);

    /* ---- Hộp mời theo dõi giữa bài. Mỗi bài một hộp có ông Đồ, bài dài thêm một dòng nhỏ gần cuối. Kênh chọn theo tên bài nên mở lại vẫn thế.
       Bài khấn: chỉ một dòng ở cuối bài, không chen vào lời khấn. ---- */
    if (!laBai || !than) return;
    function chon(ds, bo) { var l = ds.filter(function (k) { return k !== bo && da.indexOf(k) < 0; }); if (!l.length) l = ds.filter(function (k) { return k !== bo; }); return l[so % l.length]; }
    var CHINH = ['yt', 'fb', 'tt', 'yt', 'fb', 'tt', 'yt', 'fb', 'yt', 'bot'], PHU = ['fb', 'yt', 'tt', 'bot', 'fb', 'yt', 'tg', 'tt', 'ig', 'yt', 'fb', 'th'];
    var LOI = { yt: 'Ông còn kể chuyện xưa trên YouTube', fb: 'Có chuyện mới, ông đăng cả trên Facebook', tt: 'Bận thì nghe chuyện ngắn trên TikTok', bot: 'Cần tra ngày, nhắn cho bot trên Telegram' };
    var DONG = { yt: 'Chuyện mới của ông Đồ có trên YouTube.', fb: 'Chuyện mới của ông Đồ có trên Facebook.', tt: 'Chuyện ngắn của ông Đồ có trên TikTok.', bot: 'Đổi lịch, tra tuổi ngay trong Telegram.', tg: 'Tờ lịch mỗi ngày có trên kênh Telegram.', ig: 'Bạn gặp ông Đồ trên Instagram nữa nhé.', th: 'Bạn gặp ông Đồ trên Threads nữa nhé.' };
    function dongNho(k) { var o = d.createElement('aside'); o.className = 'moi-dong'; o.setAttribute('aria-label', 'Theo dõi Lịch Xưa'); o.innerHTML = lk(k, '', hinh(KENH[k][1], 40) + '<span>' + (khan_ ? DONG[k].replace('Chuyện mới của ông Đồ', 'Bài mới của Lịch Xưa') : DONG[k]) + '</span><b>' + KENH[k][3] + '</b>', 'cuoi-bai'); return o; }
var chia = $('.chia');
    if (chia) {
      /* Hàng chia sẻ của theme: đổi chữ thành icon cho gọn một dòng */
      [['a[href*="facebook"]', 'facebook'], ['a[href*="t.me"]', 'telegram'], ['.nut-chep-lk', 'chep-link']].forEach(function (x) { var n = $(x[0], chia); if (!n) return; n.setAttribute('aria-label', n.textContent.trim()); n.title = n.textContent.trim(); n.innerHTML = hinh(x[1], 30); });
      chia.className += ' gon'; chia.insertAdjacentHTML('afterbegin', '<b>Chia sẻ</b>');
      if (!khan_) chia.insertAdjacentHTML('beforeend', lk('gg', 'nut nut-dg', hinh('danh-gia', 30) + 'Đánh giá', 'cuoi-bai'));
    }
    if (khan_) { than.appendChild(dongNho(chon(['tg', 'fb', 'yt']))); return; }
    /* Chỗ đặt: trước một tiêu đề mục mà ngay trên là đoạn chữ hay danh sách, không dính ô lời cụ hay khối tranh khác */
    var tren = than.getBoundingClientRect().top, cao_ = than.offsetHeight, dat = [];
    function choDat(tl, tu, den) {
      var t = null, xa = 1; muc.forEach(function (h, i) {
        var v = (h.getBoundingClientRect().top - tren) / cao_, tr = h.previousElementSibling; if (i < 1 || v < tu || v > den || !tr || dat.some(function (x) { return Math.abs(x.getBoundingClientRect().top - h.getBoundingClientRect().top) < 420; })) return;
        var x = Math.abs(v - tl) + (/^(P|UL|OL)$/.test(tr.tagName) && !tr.className ? 0 : /cu-do|kb|tranh|sap/.test(tr.className) || tr.querySelector('img') ? .16 : .05); if (x < xa) { xa = x; t = h; }
      }); if (t) dat.push(t); return t;
    }
    /* Bốn chỗ nghỉ, cách nhau ít nhất nửa màn hình: đồ nghề (chỉ màn hình hẹp, máy tính đã có ở cột bên), mời theo dõi, một chuyện có tranh, dòng theo dõi nhỏ */
    var h1_ = choDat(.42, .3, .62) || choDat(.42, .08, .92), k1 = chon(CHINH), hDo = choDat(.18, .04, .34), hBai = cao_ > 2400 && choDat(.66, .5, .82), h2_ = cao_ > 3600 && choDat(.88, .74, .97);
    if (hDo) {
      var xd = d.createElement('nav'); xd.className = 'xen-do'; xd.setAttribute('aria-label', 'Công cụ hợp với bài');
      xd.innerHTML = '<b>Thử ngay</b>' + (HOP[nhom] || HOP.chung).filter(function (t) { return DO[t]; }).slice(0, 3).map(function (t) { return '<a href="/p/' + t + '.html"><img alt="" src="' + GOC + 'tranh/icon/' + DO[t][0] + '.svg" width="44" height="44" loading="lazy">' + DO[t][1] + '</a>'; }).join('');
      than.insertBefore(xd, hDo); d.body.classList.add('co-xen-do');
    }
    if (hBai) than.insertBefore(xenBai, hBai);
    if (h1_) {
      var m = d.createElement('aside'); m.className = 'moi-theo k-' + k1; m.setAttribute('aria-label', 'Theo dõi Lịch Xưa');
      m.innerHTML = '<img class="moi-ong" alt="" src="' + GOC + 'cu-do/cu-do-' + { yt: 'goi-video', fb: 'cho-chu', tt: 'dien-thoai', bot: 'giup-tra-lich' }[k1] + '.svg" width="640" height="800" loading="lazy" decoding="async"><div><b>' + LOI[k1] + '</b>' + lk(k1, 'moi-nut', hinh(KENH[k1][1], 30) + KENH[k1][3], 'giua-bai') + '</div>';
      than.insertBefore(m, h1_);
    }
    if (h2_) than.insertBefore(dongNho(chon(PHU, k1)), h2_);
  }
