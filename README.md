# TVU Sportify - Hệ thống quản lý nhà thi đấu Đại học Trà Vinh

TVU Sportify là hệ thống web hỗ trợ quản lý, đặt lịch và vận hành nhà thi đấu/cơ sở thể thao của Trường Đại học Trà Vinh. Dự án được xây dựng theo mô hình client-server với React ở phía giao diện, NestJS ở phía API và MongoDB làm cơ sở dữ liệu.

## Mục tiêu

- Số hóa quy trình đăng ký, xét duyệt và theo dõi lịch sử dụng sân/phòng.
- Hỗ trợ quản lý cơ sở vật chất, bảo trì, doanh thu, tin tức, liên hệ và mã khuyến mãi.
- Cung cấp dashboard thống kê phục vụ cán bộ quản lý.
- Phân quyền người dùng theo vai trò: quản trị viên, cán bộ quản lý và người đăng ký.
- Đóng gói mã nguồn, tài liệu và dữ liệu phục vụ demo/bảo vệ đồ án tốt nghiệp.

## Cấu trúc repository

```text
.
├── docs/                  # Tài liệu đồ án, đề cương, báo cáo, mô hình, hướng dẫn demo
├── src/
│   ├── backend/           # Mã nguồn API NestJS
│   ├── frontend/          # Mã nguồn giao diện React/Vite
│   ├── database/          # Thiết kế CSDL DBML
│   ├── image/             # Hình ảnh, tư liệu, sơ đồ phục vụ hệ thống và báo cáo
│   └── postman/           # Collection và environment kiểm thử API
├── backend/               # Bản làm việc hiện tại ở gốc, được giữ để không ngắt tiến trình đang chạy
└── frontend/              # Bản làm việc hiện tại ở gốc, được giữ để không ngắt tiến trình đang chạy
```

Khi nộp GitHub theo thông báo của Khoa, thư mục quan trọng là `docs/`, `src/` và file `README.md` này. Nếu không còn tiến trình đang dùng `backend/` và `frontend/` ở gốc, có thể chỉ giữ bản trong `src/` để repository gọn hơn.

## Kiến trúc tổng quan

- Frontend: React 18, Vite, React Router, CSS/Tailwind.
- Backend: Node.js, NestJS, Mongoose, JWT, bcrypt, phân quyền theo vai trò.
- Database: MongoDB, có dữ liệu mẫu tự seed khi bật biến môi trường.
- API: REST API, tiền tố mặc định `/api`.
- Công cụ kiểm thử: Postman collection trong `src/postman`.

Các module chính:

- Xác thực, đăng ký, đăng nhập và hồ sơ người dùng.
- Quản lý người dùng, vai trò và trạng thái tài khoản.
- Quản lý sân/cơ sở vật chất.
- Đặt lịch công khai, kiểm tra lịch trống, xét duyệt và theo dõi lịch sử.
- Quản lý bảo trì, doanh thu, tin tức, liên hệ và voucher.
- Dashboard thống kê và trang công khai giới thiệu hệ thống.

## Phần mềm cần thiết

- Node.js 20.x hoặc mới hơn.
- npm 10.x hoặc mới hơn.
- MongoDB local hoặc MongoDB Atlas.
- Git, Visual Studio Code.
- Postman để kiểm thử API.

## Cấu hình môi trường

Backend:

```bash
cd src/backend
copy .env.example .env
```

Nội dung mặc định:

```env
MONGO_URI=mongodb://localhost:27017/tvugym
JWT_SECRET=change-me
SEED_DEMO=true
```

Frontend:

```bash
cd src/frontend
copy .env.example .env
```

Nội dung mặc định:

```env
VITE_API_BASE=http://localhost:3000/api
```

## Cách chạy chương trình

Chạy backend:

```bash
cd src/backend
npm install
npm run start:dev
```

Backend chạy mặc định tại:

```text
http://localhost:3000/api
```

Chạy frontend trong terminal khác:

```bash
cd src/frontend
npm install
npm run dev
```

Frontend chạy mặc định tại:

```text
http://localhost:5173
```

Tài khoản quản trị demo:

```text
Tên đăng nhập: admin
Mật khẩu: admin123
```

## Kiểm thử API bằng Postman

Import các file sau:

- `src/postman/TVU_Sportify.postman_collection.json`
- `src/postman/TVU_Sportify_Local.postman_environment.json`

Sau đó chọn environment local và chạy các request theo nhóm chức năng.

## Tài liệu đồ án

Các tài liệu chính nằm trong `docs/`, gồm:

- Đề cương chi tiết đồ án.
- Báo cáo tổng hợp hệ thống.
- Kiến trúc tổng thể.
- Mô hình PlantUML/use case.
- Mô tả collections MongoDB.
- Mô tả giao diện các trang.
- Hướng dẫn chạy demo.
- Checklist chuẩn bị nộp theo thông báo của Khoa.

## Ghi chú nộp bài

Theo thông báo ngày 22/06/2026, repository GitHub cần đặt tên theo mẫu:

```text
<tn-malop-mssv-hotensv-shortname>
```

Ví dụ:

```text
tn-da22tta-nguyenvanA-dudoankqht-ai
```

Trước khi nộp, cần bổ sung các file xuất bản cuối cùng vào `docs/`: bản `.docx`, bản `.pdf`, slide `.pptx`, poster A1 `.pdf` và video/hướng dẫn demo nếu có.
