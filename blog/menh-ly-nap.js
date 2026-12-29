/* ===== Mệnh lý: Bát Tự và Huyền Không nằm ở menh-ly.js, menh-ly.css riêng; Tử Vi, Gieo quẻ, Lập cực nằm ở chuyen-gia.js, chuyen-gia.css, tải nối sau. Chỉ trang nào có mới tải (dung.mjs chèn tệp này sau cong-cu-them.js). ===== */
  var CHUYEN_GIA = { 'la-so-tu-vi': 1, 'gieo-que': 1, 'lap-cuc': 1 };
  function napMenhLy(g) {
    var ten = g.dataset.xn;
    function loi() { g.innerHTML = '<div class="ghi-chu"><p>Chưa tải được công cụ. Bạn xem lại mạng rồi thử lại.</p>' + nut + ' chinh">Tải lại</button></div>'; $('.nut', g).onclick = function () { location.reload(); }; }
    g.innerHTML = '<p class="mo" role="status">Ông Đồ đang mài mực, bạn chờ một chút…</p>'; g.style.minHeight = '70vh';
    if (!window.XNUI) {
      window.XNUI = { d: d, H: H, nut: nut, GOC: GOC, TRANG: TRANG, $: $, $$: $$, hai: hai, so: so, ngan: ngan, hoa: hoa, chep: chep, ic: ic, canh: canh, napCu: napCu, anhCon: anhCon, sach: sach, du: du, chon: chon, oNgay: oNgay, lay: lay, dat: dat, SAI: SAI, hang: hang, bang: bang, moc: moc, taiTep: taiTep, tab: tab, tabs: tabs, napAnh: napAnh, cho: [], bo: {} };
    }
    XNUI.cho.push([ten, g]);
    function xa() { XNUI.cho = XNUI.cho.filter(function (x) { if (!XNUI.dung || !XNUI.dung[x[0]]) return true; XNUI.dung[x[0]](x[1]); x[1].style.minHeight = ''; }); }
    function bo(t, xong) { // mỗi bó chỉ tải một lần, ai xin sau thì chờ chung
      var b = XNUI.bo[t]; if (b) { if (b.xong) xong(); else b.doi.push(xong); return; } b = XNUI.bo[t] = { doi: [xong] };
      var c = d.createElement('link'), s = d.createElement('script'); c.rel = 'stylesheet'; c.href = GOC + t + '.css'; d.head.appendChild(c);
      s.src = GOC + t + '.js'; s.onerror = loi; s.onload = function () { b.xong = true; b.doi.forEach(function (f) { f(); }); }; d.head.appendChild(s);
    }
    bo('menh-ly', function () { xa(); if (CHUYEN_GIA[ten]) bo('chuyen-gia', xa); });
  }
  Object.assign(KHOI, { 'bat-tu': napMenhLy, 'huyen-khong': napMenhLy, 'la-so-tu-vi': napMenhLy, 'gieo-que': napMenhLy, 'lap-cuc': napMenhLy });

