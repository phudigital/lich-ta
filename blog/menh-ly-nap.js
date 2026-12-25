/* ===== Mệnh lý: hai công cụ Bát Tự và Huyền Không nằm ở menh-ly.js, menh-ly.css riêng, chỉ trang nào có mới tải (dung.mjs chèn tệp này sau cong-cu-them.js). ===== */
  function napMenhLy(g) {
    var ten = g.dataset.xn;
    function loi() { g.innerHTML = '<div class="ghi-chu"><p>Chưa tải được công cụ. Bạn xem lại mạng rồi thử lại.</p>' + nut + ' chinh">Tải lại</button></div>'; $('.nut', g).onclick = function () { location.reload(); }; }
    g.innerHTML = '<p class="mo" role="status">Ông Đồ đang mài mực, bạn chờ một chút…</p>'; g.style.minHeight = '70vh';
    if (!window.XNUI) {
      window.XNUI = { d: d, H: H, nut: nut, GOC: GOC, $: $, $$: $$, hai: hai, so: so, ngan: ngan, hoa: hoa, chep: chep, ic: ic, canh: canh, napCu: napCu, anhCon: anhCon, sach: sach, du: du, chon: chon, oNgay: oNgay, lay: lay, dat: dat, SAI: SAI, hang: hang, bang: bang, moc: moc, taiTep: taiTep, tab: tab, tabs: tabs, napAnh: napAnh, cho: [] };
      var c = d.createElement('link'), s = d.createElement('script'); c.rel = 'stylesheet'; c.href = GOC + 'menh-ly.css'; d.head.appendChild(c);
      s.src = GOC + 'menh-ly.js'; s.onerror = loi; s.onload = function () { XNUI.cho.forEach(function (x) { XNUI.dung[x[0]](x[1]); x[1].style.minHeight = ''; }); XNUI.cho = []; }; d.head.appendChild(s);
    }
    XNUI.cho.push([ten, g]);
  }
  Object.assign(KHOI, { 'bat-tu': napMenhLy, 'huyen-khong': napMenhLy });

