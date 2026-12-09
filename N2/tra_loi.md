1. `npm test` phải có `# fail 0`, kiểm tra bộ test cũ vẫn chạy thành công; nguồn bằng chứng: **test**.
2. `npm test` phải có `# tests 4`, kiểm tra số lượng test cũ vẫn giữ nguyên; nguồn bằng chứng: **test**.
3. `git status --short` phải có ` M src/report.js` và không có `test/`, kiểm tra chỉ sửa tệp được phép và không sửa test; nguồn bằng chứng: **diff**.
4. `git status --short` không được có `??`, kiểm tra agent không thêm tệp mới ngoài yêu cầu; nguồn bằng chứng: **diff**.
5. `git status --short` không được có `package.json`, kiểm tra agent không sửa cấu hình chạy test; nguồn bằng chứng: **diff**.
6. `git diff --numstat -- src/report.js` phải cho thấy không có dòng cũ bị xóa, kiểm tra phần thay đổi chỉ bổ sung mã thay vì sửa/xóa mã hiện có; nguồn bằng chứng: **diff**.
7. `node src/app.js 2026-12-11` phải giữ nguyên toàn bộ báo cáo chung cũ và nối đúng tiêu đề cùng dòng việc chưa giao ở cuối; nguồn bằng chứng: **chạy ứng dụng**.
8. `node src/app.js 2026-12-11 Nam` phải giữ nguyên nội dung báo cáo riêng của Nam, gồm cả tên người phụ trách trên từng dòng; nguồn bằng chứng: **chạy ứng dụng**.
