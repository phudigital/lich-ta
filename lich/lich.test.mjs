// node --test test/
import test from 'node:test'; import as from 'node:assert/strict'; import { createRequire } from 'node:module';
const X = createRequire(import.meta.url)('../docs/lich.js'), D = (d, m, y) => ({ d, m, y });
test('mốc Tết và lễ âm lịch', () => {
  const T = { 2024: D(10, 2, 2024), 2025: D(29, 1, 2025), 2026: D(17, 2, 2026), 2027: D(6, 2, 2027), 2028: D(26, 1, 2028), 2030: D(2, 2, 2030), 1985: D(21, 1, 1985) };
  for (const y in T) as.deepEqual(X.sangDuong(1, 1, +y), T[y]);
  as.deepEqual(X.sangDuong(23, 12, 2026), D(30, 1, 2027)); as.deepEqual(X.sangDuong(15, 8, 2027), D(15, 9, 2027));
});
test('ngày âm không có thật trả null', () => { as.equal(X.sangDuong(30, 12, 2026), null); as.equal(X.sangDuong(1, 6, 2027, 1), null); as.deepEqual(X.sangDuong(1, 6, 2025, 1), D(25, 7, 2025)); });
test('năm nhuận', () => { for (const [y, m] of [[2020, 4], [2023, 2], [2025, 6], [2028, 5], [2031, 3], [2033, 11], [2036, 6]]) as.equal(X.thangNhuan(y), m, y); });
test('không có ngày âm bằng 0 hay trên 30, 1800–2199', () => { for (let n = X.jd(1, 1, 1800), e = X.jd(31, 12, 2199); n <= e; n++) { const s = X.tuJd(n), a = X.sangAm(s.d, s.m, s.y); as.ok(a.d >= 1 && a.d <= 30, JSON.stringify([s, a])); } });
test('Giao thừa đúng ngày cuối tháng Chạp, kể cả tháng thiếu', () => {
  as.ok(X.ngay(5, 2, 2027).suKien.some(s => s.ten === 'Giao thừa')); as.ok(X.ngay(16, 2, 2026).suKien.some(s => s.ten === 'Giao thừa')); as.ok(!X.ngay(4, 2, 2027).suKien.length);
});
test('12 thần: đúng 6 hoàng đạo mỗi tháng, tên khớp bảng', () => {
  const H = ['Thanh Long', 'Minh Đường', 'Kim Quỹ', 'Thiên Đức', 'Ngọc Đường', 'Tư Mệnh'];
  for (let m = 1; m <= 12; m++) for (const n of X.thang(m, 2027)) as.equal(n.hoangDao, H.includes(n.than));
});
test('chọn ngày: ngày kỵ không bao giờ được xếp nên chọn; xung tuổi bị loại', () => {
  for (const v in X.VIEC) for (let m = 1; m <= 12; m++) for (const n of X.thang(m, 2027)) {
    const c = X.cham(n, v, 1990); if (c.muc !== 'tranh') { as.notEqual(n.xung, 'Ngọ'); if (v !== 'cat-toc') as.ok(!n.ky.some(k => ['Tam nương', 'Nguyệt kỵ', 'Dương Công kỵ nhật'].includes(k.ten))); }
  }
});
test('sao hạn, tam tai, thái tuế 2027', () => {
  as.equal(X.saoHan(1991, 2027).sao, 'La Hầu'); as.equal(X.saoHan(1991, 2027, 1).sao, 'Kế Đô');
  const tt = [...Array(12)].map((_, i) => X.saoHan(1984 + i, 2027)); as.deepEqual(tt.filter(t => t.tamTai).map(t => t.chi), ['Mão', 'Mùi', 'Hợi']); as.ok(tt.filter(t => t.tamTai).every(t => t.tamTai === 3));
  as.deepEqual(tt.filter(t => t.thaiTue).map(t => t.chi), ['Tý', 'Sửu', 'Mùi', 'Tuất']);
});
const NAM = [...Array(12)].flatMap((_, i) => X.thang(i + 1, 2027)), dem = f => NAM.reduce((o, n) => { const k = f(n); o[k] = (o[k] || 0) + 1; return o; }, {});
test('Trạng Trình: tên can chi có thật, ngày khớp được thêm 1 điểm, ngày kỵ vẫn là tránh', () => {
  const ten = new Set(NAM.map(n => n.canChi.ngay)), so = {}; for (const v in X.TT) { so[v] = X.TT[v].length; for (const t of X.TT[v]) as.ok(ten.has(t), v + ' ' + t); as.equal(new Set(X.TT[v]).size, X.TT[v].length, v); }
  as.deepEqual(so, { 'khai-truong': 26, 'cuoi-hoi': 11, 'dong-tho': 15, 'nhap-trach': 21, 'xuat-hanh': 26, 'mua-xe': 18, 'ky-hop-dong': 18 });
  let khop = 0; for (const n of NAM) for (const v in X.VIEC) { const c = X.cham(n, v), co = !!X.TT[v] && X.TT[v].includes(n.canChi.ngay); as.equal(c.cong.some(t => /Trạng Trình/.test(t)), co); if (co && c.tranh.length) { khop++; as.equal(c.muc, 'tranh'); } } as.ok(khop > 0);
});
test('Trạng Trình: hai điều kỵ thêm', () => {
  for (const n of NAM) {
    if (['Quý Mùi', 'Ất Mùi', 'Mậu Ngọ'].includes(n.canChi.ngay)) as.equal(X.cham(n, 'dong-tho').muc, 'tranh');
    if ((n.al.m === 1 && [7, 21].includes(n.al.d)) || (n.al.m === 8 && [4, 5, 18, 19].includes(n.al.d))) { as.ok(X.cham(n, 'ky-hop-dong').tranh.some(t => /Trường Đoản Tinh/.test(t))); as.ok(!X.cham(n, 'mua-xe').tranh.some(t => /Trường Đoản Tinh/.test(t))); }
  }
});
test('năm 2027: số ngày mỗi mức', () => {
  as.deepEqual(dem(n => X.danhGia(n).ten), { 'Ngày tốt': 79, 'Tốt vừa': 47, 'Bình thường': 58, 'Nên tránh việc lớn': 181 });
  as.deepEqual(Object.keys(X.VIEC).map(v => NAM.filter(n => X.cham(n, v).muc === 'nen').length), [26, 21, 23, 36, 27, 33, 24, 33]);
});
test('ngày hợp tuổi: bảng xếp, xung tuổi luôn tránh, xấu nhất là ngày tránh lại khắc người', () => {
  const BANG = { sinh: ['Rất hợp', 'Hợp', 'Dùng được', 'Tránh'], cung: ['Rất hợp', 'Hợp', 'Dùng được', 'Tránh'], nguoiKhac: ['Hợp', 'Dùng được', 'Dùng được', 'Tránh'], nguoiSinh: ['Dùng được', 'Dùng được', 'Không hợp', 'Tránh'], khac: ['Cân nhắc', 'Không hợp', 'Không hợp', 'Xấu nhất'] };
  const QH = { 'Hỏa': 'sinh', 'Thổ': 'cung', 'Thủy': 'nguoiKhac', 'Kim': 'nguoiSinh', 'Mộc': 'khac' }, M = ['Ngày tốt', 'Tốt vừa', 'Bình thường', 'Nên tránh việc lớn']; // 1990 mệnh Thổ, tuổi Ngọ
  for (const n of NAM) { const h = X.hopNguoi(n, 1990); as.equal(h.qh, QH[n.hanh]); as.equal(h.xung, n.canChi.ngay.endsWith('Tý')); as.equal(h.muc, h.xung ? (h.qh === 'khac' && h.dg.lop === 'xau' ? 'Xấu nhất' : 'Tránh') : BANG[h.qh][M.indexOf(h.dg.ten)]); }
  const l = NAM.map(n => X.hopNguoi(n, 1990)), nhat = l.filter(h => h.muc === 'Rất hợp'); as.ok(nhat.length > 0); as.ok(Math.max(...nhat.map(h => h.bac)) < Math.min(...l.filter(h => h.muc === 'Hợp').map(h => h.bac)));
  as.ok(Math.max(...nhat.filter(h => h.qh === 'sinh').map(h => h.bac)) < Math.min(...nhat.filter(h => h.qh === 'cung').map(h => h.bac)));
  for (let y = 1930; y <= 2030; y++) as.ok(X.hopNguoi(NAM[0], y).muc);
});
test('chọn ngày có xét mệnh: không nhập năm sinh thì y như cũ', () => {
  for (const n of NAM) for (const v in X.VIEC) as.deepEqual(X.chamNguoi(n, v), X.cham(n, v));
});
test('chọn ngày có xét mệnh: chỉ ngày nên chọn mà khắc người mới hạ xuống dùng được', () => {
  let ha = 0;
  for (const s of [1984, 1986, 1988, 1990, 1996]) for (const n of NAM) for (const v in X.VIEC) {
    const c = X.cham(n, v, s), k = X.chamNguoi(n, v, s), h = X.hopNguoi(n, s), phaiHa = c.muc === 'nen' && h.qh === 'khac';
    as.equal(k.muc, phaiHa ? 'duoc' : c.muc); as.equal(!!k.ha, phaiHa); as.equal(k.diem, c.diem); as.deepEqual(k.tranh, c.tranh); as.deepEqual([k.qh, k.hanh, k.menh], [h.qh, h.hanh, h.menh]); ha += phaiHa;
  }
  as.ok(ha > 0);
});
test('chọn ngày có xét mệnh: 11/7/2027 khai trương, ngày Mộc khắc người mệnh Thổ 1990', () => {
  const n = X.ngay(11, 7, 2027); as.equal(X.chamNguoi(n, 'khai-truong', 1990).muc, 'duoc'); as.equal(X.chamNguoi(n, 'khai-truong').muc, 'nen');
});
