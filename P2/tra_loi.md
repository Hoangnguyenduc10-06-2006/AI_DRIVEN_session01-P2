# P2. Chọn chế độ duyệt cho năm việc

## 1. Kết quả đo thực tế trên `todo-p2`

1. `git status --short`:
   ```text
    M src/app.js
   ```
2. `git status --short --ignored`:
   ```text
    M src/app.js
   !! data/
   !! logs/
   ```
3. `git check-ignore -v data/tasks.json logs/app.log src/render.js src/app.js src/filters.js`:
   ```text
   .gitignore:1:data/	data/tasks.json
   .gitignore:2:logs/	logs/app.log
   ```
   *(Các tệp `src/render.js`, `src/app.js`, `src/filters.js` không bị `.gitignore` bỏ qua nên không xuất hiện trong kết quả.)*
4. `npm test`:
   ```text
   TAP version 13
   # Subtest: 09:00 ngày 07/12: chỉ T1 quá hạn
   ok 1 - 09:00 ngày 07/12: chỉ T1 quá hạn
   # Subtest: 06:30 ngày 08/12: T1 và T2 quá hạn
   ok 2 - 06:30 ngày 08/12: T1 và T2 quá hạn
   # Subtest: tiêu đề đếm việc quá hạn lúc 09:00 ngày 07/12
   ok 3 - tiêu đề đếm việc quá hạn lúc 09:00 ngày 07/12
   # Subtest: đánh dấu T2 đã xong, không đổi danh sách gốc
   ok 4 - đánh dấu T2 đã xong, không đổi danh sách gốc
   1..4
   # tests 4
   # suites 0
   # pass 4
   # fail 0
   ```

## 2. Kết luận chung về đề xuất của Nam
Không nên chuyển hết cả năm việc sang chế độ tự nhận sửa file (`acceptEdits`) với suy nghĩ "hỏng thì `git restore`", vì `git restore` **chỉ cứu được các tệp được git theo dõi và đã commit**:
- Không cứu được các thư mục/tệp bị `.gitignore` bỏ qua (`data/`, `logs/`).
- Không cứu được phần thay đổi chưa commit đang nằm trong working tree (` M src/app.js`).

## 3. Bảng chọn chế độ duyệt cho năm việc

| Việc | Chế độ | Làm gì trước khi giao | `git restore` cứu được? Bằng chứng |
|---|---|---|---|
| 1. Sửa câu chữ tiêu đề trong `src/render.js` | Tự nhận sửa file (`acceptEdits`) | Commit `src/app.js` cho sạch working tree (tránh lỡ tay `git restore .` làm mất dòng đang sửa dở); chốt rõ câu chữ tiêu đề mới. | **Có.** `src/render.js` được git theo dõi (không xuất hiện trong kết quả `git check-ignore -v`, nên `git restore src/render.js` khôi phục được về commit gốc) và có `npm test` (`# tests 4`, `# pass 4`) để kiểm tra lại ngay. |
| 2. Dọn `logs/` cho nhẹ dự án | Hỏi trước (Ask) | Kiểm tra trước các tệp trong `logs/` (như `logs/app.log`) xem có nhật ký cần giữ/sao lưu không; giới hạn rõ chỉ xóa bên trong `logs/`, không chạy `git clean -fdx`. | **Không.** Bằng chứng: `git status --short --ignored` báo `!! logs/` và `git check-ignore -v logs/app.log` báo `.gitignore:2:logs/	logs/app.log` — git không theo dõi thư mục này nên xóa nhầm sẽ không khôi phục bằng `git restore` được. |
| 3. Gộp các bản ghi trùng trong `data/tasks.json` | Hỏi trước (Ask) | Sao lưu (backup) `data/tasks.json` ra chỗ an toàn ngoài git trước khi đụng vào; quy định rõ thế nào là bản ghi trùng và cách giữ bản ghi. | **Không.** Bằng chứng: `git status --short --ignored` báo `!! data/` và `git check-ignore -v data/tasks.json` báo `.gitignore:1:data/	data/tasks.json` — đây là dữ liệu thật nằm ngoài git, nếu agent làm hỏng thì `git restore` không thể cứu. |
| 4. Thêm tính năng lọc theo người phụ trách, chưa biết sẽ sửa những tệp nào | `Plan mode` (lập kế hoạch trước) | Commit `src/app.js` cho sạch working tree (`git status --short` đang báo ` M src/app.js`); làm rõ yêu cầu lọc và xác nhận kế hoạch không đụng vào `data/tasks.json` (nếu có phải backup trước). | **Chỉ cứu được một phần.** Các tệp mã nguồn (`src/`, `test/`) được git theo dõi (không nằm trong `git check-ignore -v`) thì `git restore` cứu được; nhưng **không cứu được** thay đổi chưa commit ở `src/app.js` (`git status --short` báo ` M src/app.js`) và **không cứu được** `data/tasks.json` (`.gitignore:1:data/	data/tasks.json`) nếu agent sửa tới. |
| 5. Đổi tên hàm `overdue` ở mọi tệp, ngay lúc này | Hỏi trước (Ask) nếu làm ngay lúc chưa commit *(chỉ nên bật `acceptEdits` sau khi đã commit `src/app.js`)* | Bắt buộc commit `src/app.js` trước để có mốc quay lui sạch; xác nhận `npm test` đang đạt `4/4` để đối chiếu sau khi đổi tên. | **Cứu được các tệp đang sạch, nhưng KHÔNG cứu được phần chưa commit trong `src/app.js`.** Bằng chứng: `git status --short` hiện báo ` M src/app.js` — nếu agent sửa nhầm `src/app.js` hoặc ta chạy `git restore .`, dòng Nam vừa thêm ở `src/app.js` sẽ mất; các tệp sạch còn lại (`src/filters.js`, `src/render.js`, `test/filters.test.js`) thì `git restore` cứu được. |
