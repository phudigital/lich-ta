/* ===== Trang Công cụ (/p/cong-cu.html): chọn công cụ bên trái là dùng ngay bên phải, "Xem chi tiết" sang trang riêng. dung.mjs chèn tệp này sau menh-ly-nap.js.
     Danh sách do {{ban-cc}} trong noi-dung.mjs in ra, vẫn là link thật nên không có JS thì bấm sang trang riêng như thường.
     Mỗi công cụ chỉ dựng một lần rồi giấu đi, quay lại thì số đã điền còn nguyên. #cc=<trang> trên địa chỉ để nút lùi của trình duyệt và link chia sẻ mở đúng công cụ. ===== */
  KHOI['ban-cc'] = function (g) {
    var ds = $$('a[data-k]', g), nha = {}, dang = '', dayVao = false, TUA = d.title, rong = window.matchMedia('(min-width:900px)'), cho = d.createElement('section');
    cho.className = 'bcc-cho'; cho.hidden = true; cho.setAttribute('aria-labelledby', 'bcc-ten');
    cho.innerHTML = nut + ' bcc-lui">‹ Tất cả công cụ</button><div class="bcc-tua"><img alt="" width="56" height="56"><div><h2 id="bcc-ten" tabindex="-1"></h2><p></p></div><a class="nut">Xem chi tiết</a></div><div class="bcc-than"></div><a class="bcc-ct"><b>Xem chi tiết</b><span></span></a>';
    g.appendChild(cho); g.classList.add('bcc-chay');
    function doCao() { g.style.setProperty('--cao', $('.bcc-ds', g).offsetHeight + 'px'); } doCao(); window.addEventListener('resize', doCao); $$('details', g).forEach(function (x) { x.addEventListener('toggle', doCao); }); // danh sách dài hơn màn hình thì dừng ở mép dưới
    function tim(s) { return ds.filter(function (a) { return a.dataset.cc === s; })[0]; }
    function trenLink() { var m = /^#cc=([\w-]+)$/.exec(location.hash), s = history.state && history.state.cc; return m ? tim(m[1]) : s && tim(s); } // vài công cụ tự xoá phần # nên nhớ thêm trong state
    function mo(a) {
      var s = a.dataset.cc, o = nha[s], t = $('h2', cho); dang = s; TRANG = a.href.split(/[?#]/)[0]; if (window.XNUI) XNUI.TRANG = TRANG; // nút Chép link của công cụ trỏ về trang riêng của nó
      ds.forEach(function (x) { if (x === a) x.setAttribute('aria-current', 'true'); else x.removeAttribute('aria-current'); }); a.closest('details').open = true;
      $('.bcc-tua img', cho).src = $('img', a).src; t.textContent = a.textContent; $('.bcc-tua p', cho).textContent = a.dataset.mo; $('.bcc-tua a', cho).href = $('.bcc-ct', cho).href = a.href; $('.bcc-ct span', cho).textContent = a.textContent + ': cách dùng và giải thích đầy đủ'; d.title = a.textContent + ' | Lịch Xưa';
      cho.hidden = false; g.classList.add('dang-mo'); Object.keys(nha).forEach(function (k) { nha[k].hidden = k !== s; });
      if (o) return;
      o = nha[s] = d.createElement('div'); o.setAttribute('data-xn', a.dataset.k); a.dataset.o && a.dataset.o.split('&').forEach(function (p) { p = p.split('='); o.dataset[p[0]] = p[1]; });
      $('.bcc-than', cho).appendChild(o);
      try { KHOI[a.dataset.k](o); o.classList.add('xong'); } catch (e) { if (window.console) console.error(s, e); o.innerHTML = '<p>Công cụ này chưa mở được ở đây. <a href="' + a.href + '">Mở trang riêng</a>.</p>'; }
    }
    function dong() { dang = ''; cho.hidden = true; g.classList.remove('dang-mo'); d.title = TUA; ds.forEach(function (x) { x.removeAttribute('aria-current'); }); }
    function toi() { var y = cho.getBoundingClientRect().top; if (y < 0 || y > innerHeight * .4 || !rong.matches) cho.scrollIntoView(); $('h2', cho).focus({ preventScroll: true }); }
    ds.forEach(function (a) {
      a.addEventListener('click', function (e) {
        if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button) return; e.preventDefault();
        if (dang !== a.dataset.cc) { mo(a); dayVao = true; try { history.pushState({ cc: a.dataset.cc }, '', '#cc=' + a.dataset.cc); } catch (x) {} } toi();
      });
    });
    $('.bcc-lui', cho).onclick = function () { var a = tim(dang); if (dayVao && history.state && history.state.cc) history.back(); else { dong(); try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {} } if (a) setTimeout(function () { if (g.getBoundingClientRect().top < 0) g.scrollIntoView(); a.focus({ preventScroll: true }); }, 60); };
    window.addEventListener('popstate', function () { var a = trenLink(); if (a) { if (dang !== a.dataset.cc) mo(a); } else if (!location.hash) { if (rong.matches) mo(ds[0]); else dong(); } });
    var dau = trenLink(); if (dau) { mo(dau); setTimeout(function () { cho.scrollIntoView(); }, 0); } else if (rong.matches) mo(ds[0]);
  };
  /* Các cụm công cụ (details.cum) ở trang Công cụ và menu của ứng dụng: nhớ cụm nào bạn đã mở hoặc gập, cụm có công cụ đang dùng thì luôn mở. */
  function gapCum() {
    var nho = {}; try { nho = JSON.parse(localStorage.getItem('xn-cum')) || {}; } catch (e) {}
    $$('details.cum').forEach(function (c) {
      var k = c.dataset.cum; if ($('[aria-current]', c)) c.open = true; else if (k in nho) c.open = !!nho[k];
      $('summary', c).addEventListener('click', function () { nho[k] = c.open ? 0 : 1; try { localStorage.setItem('xn-cum', JSON.stringify(nho)); } catch (e) {} });
    });
  }
