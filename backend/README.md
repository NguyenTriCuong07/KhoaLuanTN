# Backend quản lý nhà thi đấu TVU

## Khởi chạy

1. Cài đặt thư viện
2. Tạo `.env` từ `.env.example`
3. Chạy `npm run start:dev`

## Dữ liệu mẫu

- Đặt `SEED_DEMO=true` để thêm dữ liệu mẫu cho sân, lịch đặt, bảo trì, doanh thu và người dùng.

## Tài khoản quản trị mặc định

- Tên đăng nhập: admin
- Mật khẩu: admin123

## API

- `GET /api`
- `GET /api/health`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/users`
- `GET /api/facilities`
- `GET /api/bookings`
- `GET /api/maintenance`
- `GET /api/revenue`
