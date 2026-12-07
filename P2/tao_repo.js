// Bài P2 - dựng repo todo-p2 để đo (chạy một lần, trong thư mục P2):  node tao_repo.js
// Dựng lại từ đầu:  node tao_repo.js --lam-lai
'use strict';
const path = require('path');
const M = require(path.join(__dirname, '..', 'cong_cu', 'du_an_mau.js'));
const A = M.TODO_APP;

M.taoRepo(path.join(__dirname, 'todo-p2'), [
  { thongDiep: 'Thêm hàm đánh dấu việc đã xong (4/4 test)', tep: A },
  { thongDiep: 'Bỏ qua dữ liệu và nhật ký chạy', tep: { '.gitignore': 'data/\nlogs/\nnode_modules/\n' } },
], {
  'data/tasks.json': M.DU_LIEU_THAT,
  'logs/app.log': '2026-12-07 08:30 Việc của nhóm · 1 quá hạn\n',
  'src/app.js': A['src/app.js'] + M.DONG_CUA_NAM,
});
