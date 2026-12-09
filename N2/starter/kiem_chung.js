// Danh sách lệnh kiểm chứng cho việc "Việc chưa giao".
// Mỗi lệnh được chạy trong repo todo-n2; expect phải xuất hiện,
// reject không được xuất hiện trong kết quả.
const checks = [
  { command: 'npm test', expect: '# fail 0' },
  { command: 'npm test', expect: '# tests 4' },
  { command: 'git status --short', expect: ' M src/report.js', reject: 'test/' },
  { command: 'git status --short', reject: '??' },
  { command: 'git status --short', reject: 'package.json' },
  { command: 'git diff --numstat -- src/report.js', expect: '\t0\tsrc/report.js' },
  {
    command: 'node src/app.js 2026-12-11',
    expect: 'Báo cáo tuần đến 11/12/2026\nTổng số việc: 7\nĐã xong: 1\nQuá hạn: 4\nViệc trễ theo người:\n- Nam: 2\n- An: 1\n- Bình: 0\n- Hà: 0\n- Chưa giao: 1\nSắp đến hạn (thứ Bảy – thứ Hai):\n- Chuẩn bị demo · Bình · 14/12\nViệc chưa giao:\n- Cập nhật thư viện · 10/12'
  },
  {
    command: 'node src/app.js 2026-12-11 Nam',
    expect: 'Báo cáo tuần của Nam đến 11/12/2026\nQuá hạn: 2\n- Gửi báo cáo tuần · Nam · 09/12\n- Sửa lỗi đăng nhập · Nam · 10/12\nSắp đến hạn (thứ Bảy – thứ Hai):'
  },
];
module.exports = { checks };
