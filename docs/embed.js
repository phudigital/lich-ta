/* Mã nhúng Lịch Xưa: giữ nguyên các thuộc tính data-* của bản PHP cũ. */
(function () {
  var script = document.currentScript || document.scripts[document.scripts.length - 1];
  if (!script) return;
  function a(ten, md) { return script.getAttribute('data-' + ten) || md; }
  var mount = a('target') ? document.getElementById(a('target')) : null;
  if (!mount) { mount = document.createElement('div'); script.parentNode.insertBefore(mount, script); }

  /* Nếu thẻ script còn trỏ xemngay.io.vn (được chuyển hướng tới đây) thì khung vẫn lấy từ GitHub Pages. */
  var u = new URL(script.src);
  var goc = /(^|\.)xemngay\.io\.vn$/.test(u.hostname) ? 'https://phudigital.github.io/lich-ta/' : new URL('./', u).href;
  var src = new URL('embed.html', goc);
  ['day', 'month', 'year'].forEach(function (ten) { if (a(ten)) src.searchParams.set(ten, a(ten)); });

  var iframe = document.createElement('iframe');
  iframe.src = src.href;
  iframe.title = a('title', 'Lịch âm Việt Nam');
  iframe.loading = 'lazy';
  iframe.style.cssText = 'border:0;display:block;overflow:hidden';
  iframe.style.width = a('width', '100%');
  iframe.style.maxWidth = a('max-width', '760px');
  iframe.style.height = a('height', '620px');
  iframe.style.borderRadius = a('radius', '18px');

  if (a('auto-height') !== 'false') {
    window.addEventListener('message', function (e) {
      if (e.source !== iframe.contentWindow || !e.data || e.data.type !== 'lta:embed-height') return;
      var h = parseInt(e.data.height, 10);
      if (h > 0) iframe.style.height = Math.max(h, 360) + 'px';
    });
  }
  mount.innerHTML = '';
  mount.appendChild(iframe);
})();
