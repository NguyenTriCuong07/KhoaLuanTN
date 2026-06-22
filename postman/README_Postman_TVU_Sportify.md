# Kiem thu TVU Sportify bang Postman

## 1. Chay backend

Trong thu muc `backend`:

```powershell
npm run start:dev
```

Backend dang dung base URL:

```text
http://localhost:3000/api
```

Tai khoan admin mac dinh neu da seed demo:

```text
username: admin
password: admin123
```

## 2. Import vao Postman

Import 2 file sau:

- `postman/TVU_Sportify.postman_collection.json`
- `postman/TVU_Sportify_Local.postman_environment.json`

Sau khi import, chon environment `TVU Sportify Local`.

## 3. Thu tu test khuyen nghi

1. Chay `Smoke / GET /api`
2. Chay `Smoke / GET /health`
3. Chay `Auth / Login admin`
4. Chay `Auth / Get me`
5. Chay `Public API / List public facilities`
6. Chay `Admin - Facilities / Create facility`
7. Chay `Admin - Bookings / Create booking`
8. Chay cac request con lai theo module can kiem thu

Request `Login admin` se tu dong luu `accessToken`.
Request list/create facility se tu dong luu `facilityId`.
Request create booking se tu dong luu `bookingId`.

## 4. Kiem thu theo Bang 4.2

Trong collection co folder rieng:

```text
Bang 4.2 - Kiem thu chuc nang
```

Chay cac request trong folder nay theo dung thu tu tu 01 den 12. Cac request se tu dong luu:

- `accessToken`: sau khi dang nhap.
- `facilityId`: sau khi lay danh sach san public.
- `bookingId`: sau khi tao phieu dat san.
- `paymentCode`: sau khi tao/tra cuu booking thanh toan chuyen khoan.
- `requestCode`: sau khi gui yeu cau lien he.

Neu request 07 `Tao lich bao tri` bao `400 Bad Request` va body van hien `"facilityId": "{{facilityId}}"`, nghia la Postman chua co gia tri `facilityId`. Can chay lai request 03 `Xem danh sach san cong khai` truoc; neu request 03 tra ve mang rong, chay them `Admin - Facilities / Create facility` de tao san mau va luu `facilityId`.

Goc phai tren cua Postman nen chon environment `TVU Sportify Local`. Neu dang hien `No environment`, cac bien trong environment co the khong duoc luu/lay dung khi chay tung request rieng le.

| STT | Chuc nang | API trong bang bao cao | Route thuc te trong backend/Postman |
| --- | --- | --- | --- |
| 1 | Dang nhap | `POST /api/auth/login` | `POST {{baseUrl}}/auth/login` |
| 2 | Lay thong tin nguoi dung hien tai | `GET /api/auth/me` | `GET {{baseUrl}}/auth/me` |
| 3 | Xem danh sach san cong khai | `GET /api/public/facilities` | `GET {{baseUrl}}/public/facilities` |
| 4 | Xem timeline lich san | `GET /api/public/bookings/timeline` | `GET {{baseUrl}}/public/bookings/timeline?date=2026-07-02` |
| 5 | Tao phieu dat san | `POST /api/public/bookings` | `POST {{baseUrl}}/public/bookings` |
| 6 | Duyet phieu dat san | `PATCH /api/bookings//approve` | `PATCH {{baseUrl}}/bookings/{{bookingId}}/status` |
| 7 | Tao lich bao tri | `POST /api/maintenance` | `POST {{baseUrl}}/maintenance` |
| 8 | Kiem tra voucher | `POST /api/vouchers/validate` | `GET {{baseUrl}}/public/vouchers/validate?code={{voucherCode}}` |
| 9 | Tra cuu thanh toan | `GET /api/public/payments/lookup` | `GET {{baseUrl}}/public/bookings/{{bookingId}}/payment?phone=0900000002` |
| 10 | Nhan webhook SePay | `POST /api/payments/sepay/webhook` | `POST {{baseUrl}}/webhooks/sepay` |
| 11 | Xem danh sach tin tuc | `GET /api/public/news` | `GET {{baseUrl}}/public/news` |
| 12 | Gui yeu cau lien he | `POST /api/public/contacts` | `POST {{baseUrl}}/public/contact-requests` |

Luu y: mot so API trong bang bao cao la ten rut gon theo chuc nang. Khi chay Postman can dung route thuc te cua backend o cot cuoi.

## 5. Mo ta cac API test

| Nhom | Request | Mo ta |
| --- | --- | --- |
| Smoke | `GET /api` | Kiem tra endpoint goc cua backend sau prefix `/api`, xac nhan server dang phan hoi. |
| Smoke | `GET /health` | Kiem tra tinh trang hoat dong cua backend qua health check. |
| Auth | `Login admin` | Dang nhap bang tai khoan admin, lay `accessToken` va luu token de goi API noi bo. |
| Auth | `Get me` | Kiem tra token hop le bang cach lay thong tin nguoi dung hien tai. |
| Auth | `Reject wrong password` | Kiem tra backend tra `401 Unauthorized` khi dang nhap sai mat khau. |
| Public API | `List public facilities` | Lay danh sach san public, dong thoi luu `facilityId` dau tien neu co du lieu. |
| Public API | `Check public booking availability` | Kiem tra mot khung gio cua san con trong hay bi trung booking/bao tri. |
| Public API | `Create public contact request` | Gui yeu cau lien he public va kiem tra validate form lien he. |
| Public API | `List public news` | Lay danh sach tin tuc cong khai cho nguoi dung. |
| Admin - Facilities | `List facilities` | Lay danh sach san trong khu quan tri, can Bearer token. |
| Admin - Facilities | `Create facility` | Tao san mau va luu `facilityId` cho cac request booking/maintenance. |
| Admin - Facilities | `Update facility` | Cap nhat gia/trang thai san de kiem tra API PATCH va validation. |
| Admin - Bookings | `Create booking` | Tao phieu dat san mau tu `facilityId` va luu `bookingId`. |
| Admin - Bookings | `List bookings` | Lay danh sach booking de doi chieu phieu vua tao. |
| Admin - Bookings | `Approve booking` | Duyet booking bang `bookingId`, kiem tra cap nhat trang thai. |
| Admin - Other Modules | `Create voucher` | Tao voucher mau voi ma `voucherCode`. |
| Admin - Other Modules | `Validate voucher` | Kiem tra API public xac thuc voucher co hop le hay khong. |
| Admin - Other Modules | `Create maintenance` | Tao lich bao tri cho san trong `facilityId`. |
| Admin - Other Modules | `Create revenue` | Tao ban ghi doanh thu mau. |
| Admin - Other Modules | `Revenue summary` | Lay tong hop doanh thu de kiem tra API bao cao. |

## 6. Cac nhom test nen bao cao

- Dang nhap dung/sai thong tin.
- API public khong can token.
- API admin/manager can Bearer token.
- Tao, sua, doc du lieu san.
- Tao, duyet, tim lich dat san.
- Kiem tra validation khi thieu field bat buoc hoac sai kieu du lieu.
- Kiem tra phan quyen: requester khong duoc goi API admin.

## 7. Loi thuong gap

- `ECONNREFUSED`: backend chua chay hoac sai port.
- `401 Unauthorized`: chua chay `Auth / Login admin` hoac token het han.
- `403 Forbidden`: tai khoan khong co role phu hop.
- `400 Bad Request`: body sai field, thieu field bat buoc, hoac gui field la ngoai DTO.
- `facilityId` rong: chay `Public API / List public facilities` hoac `Admin - Facilities / Create facility` truoc.
