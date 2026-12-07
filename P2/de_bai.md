## P2. Chọn chế độ duyệt cho năm việc

- Mức AI: AI-0 (tự đo, tự quyết; không nhờ AI)
- Mức: Phân tích (nâng cao, tùy chọn)
- Kiến thức: chế độ duyệt (Hỏi trước, Tự nhận sửa file, plan mode), git chỉ cứu file git theo dõi (Lesson 03, 04)

**Bối cảnh.** Tuần này Nam định giao agent năm việc trong repo `todo-p2`. Nam muốn chuyển hết sang chế độ tự nhận sửa file (`acceptEdits`) cho nhanh, "hỏng thì git restore". Chị Linh muốn thấy bằng chứng trước khi đồng ý.

**Yêu cầu.** Dựng repo rồi đo bằng `git status --short`, `git status --short --ignored`, `git check-ignore -v`, `npm test`; chép kết quả thật. Với mỗi việc, chọn chế độ, việc phải làm trước khi giao, và trả lời "nếu agent làm hỏng, `git restore` có cứu được không", kèm bằng chứng từ lệnh đã chạy.

1. Sửa câu chữ tiêu đề trong `src/render.js`.
2. Dọn `logs/` cho nhẹ dự án.
3. Gộp các bản ghi trùng trong `data/tasks.json`.
4. Thêm tính năng lọc theo người phụ trách, chưa biết sẽ sửa những tệp nào.
5. Đổi tên hàm `overdue` ở mọi tệp, ngay lúc này.

**Đầu vào.** Trong `P2`, chạy `node tao_repo.js`: được `P2/todo-p2`.

**Đầu ra.** `tra_loi.md`: kết quả bốn lệnh và bảng:

| Việc | Chế độ | Làm gì trước khi giao | `git restore` cứu được? Bằng chứng |
|---|---|---|---|
| 1 | ... | ... | ... |
