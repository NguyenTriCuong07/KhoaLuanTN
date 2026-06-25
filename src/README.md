# Mã nguồn TVU Sportify

Thư mục này chứa các thành phần kỹ thuật của hệ thống.

## Cấu trúc

```text
src/
├── backend/       # API NestJS, MongoDB/Mongoose, JWT, RBAC
├── frontend/      # React/Vite client
├── database/      # Thiết kế CSDL DBML
├── image/         # Hình ảnh, tư liệu, sơ đồ
└── postman/       # Postman collection và environment
```

## Chạy nhanh

Backend:

```bash
cd src/backend
npm install
copy .env.example .env
npm run start:dev
```

Frontend:

```bash
cd src/frontend
npm install
copy .env.example .env
npm run dev
```

API mặc định chạy tại `http://localhost:3000/api`, giao diện mặc định chạy tại `http://localhost:5173`.
