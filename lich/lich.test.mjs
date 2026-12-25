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
