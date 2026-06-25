# Hướng dẫn sử dụng và chạy demo

## 1. Chuẩn bị môi trường

Cài đặt các phần mềm sau:

- Node.js 20.x hoặc mới hơn.
- npm 10.x hoặc mới hơn.
- MongoDB local hoặc tài khoản MongoDB Atlas.
- Git.
- Postman.

## 2. Chạy MongoDB

Nếu dùng MongoDB local, đảm bảo service MongoDB đang chạy tại:

```text
mongodb://localhost:27017
```

Database mặc định của hệ thống:

```text
tvugym
```

## 3. Cấu hình backend

```bash
cd src/backend
copy .env.example .env
```

Kiểm tra file `.env`:

```env
MONGO_URI=mongodb://localhost:27017/tvugym
JWT_SECRET=change-me
SEED_DEMO=true
```

`SEED_DEMO=true` giúp tạo dữ liệu mẫu phục vụ demo.

## 4. Chạy backend

```bash
cd src/backend
npm install
npm run start:dev
```

Kiểm tra API:

```text
GET http://localhost:3000/api/health
```

## 5. Cấu hình frontend

```bash
cd src/frontend
copy .env.example .env
```

Kiểm tra file `.env`:

```env
VITE_API_BASE=http://localhost:3000/api
```

## 6. Chạy frontend

```bash
cd src/frontend
npm install
npm run dev
```

Mở trình duyệt tại:

```text
http://localhost:5173
```

## 7. Tài khoản demo

```text
Tên đăng nhập: admin
Mật khẩu: admin123
```

## 8. Kịch bản demo đề xuất

1. Mở trang chủ công khai và xem danh sách sân/cơ sở vật chất.
2. Thực hiện kiểm tra lịch trống và gửi yêu cầu đặt sân.
3. Đăng nhập bằng tài khoản quản trị.
4. Duyệt/từ chối yêu cầu đặt sân trong màn hình quản lý.
5. Quản lý danh mục sân/cơ sở vật chất.
6. Tạo lịch bảo trì và xem ảnh hưởng đến lịch đặt.
7. Ghi nhận doanh thu và xem dashboard thống kê.
8. Quản lý tin tức, liên hệ và voucher nếu cần minh họa thêm chức năng.

## 9. Kiểm thử bằng Postman

Import:

- `src/postman/TVU_Sportify.postman_collection.json`
- `src/postman/TVU_Sportify_Local.postman_environment.json`

Chọn environment local, sau đó chạy các request theo thứ tự: health, auth, users, facilities, bookings, maintenance, revenue, news, contact requests, vouchers.
