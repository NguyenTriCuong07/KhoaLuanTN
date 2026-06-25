# Thiết kế poster A1 - TVU Sportify

## 1. Thông số thiết kế

- Khổ giấy: A1 dọc, 594 x 841 mm.
- Phong cách: hiện đại, học thuật, công nghệ, rõ khối thông tin như mẫu tham khảo.
- Màu chủ đạo: xanh dương đậm, xanh cyan, trắng, xám nhạt.
- Màu nhấn: xanh lá hoặc cam nhạt cho trạng thái đặt sân/thống kê.
- Font gợi ý: Be Vietnam Pro, Montserrat, Inter hoặc Arial.
- Tỉ lệ nội dung: 35% hình ảnh giao diện, 45% khối chức năng/kết quả, 20% thông tin đề tài và kết luận.

## 2. Bố cục tổng thể

### Header

Đặt ở góc trên trái:

```text
TRƯỜNG ĐẠI HỌC TRÀ VINH
TRƯỜNG KỸ THUẬT VÀ CÔNG NGHỆ
KHOA CÔNG NGHỆ THÔNG TIN
```

Đặt ở giữa/phải, chữ lớn:

```text
XÂY DỰNG HỆ THỐNG
QUẢN LÝ NHÀ THI ĐẤU
ĐẠI HỌC TRÀ VINH
```

Dòng phụ:

```text
TVU Sportify - Số hóa quy trình đặt lịch, quản lý cơ sở vật chất và thống kê vận hành
```

Gợi ý hình ảnh chính: ảnh dashboard/trang đặt sân của hệ thống, đặt lệch trái ở phần đầu poster.

### Khối 1 - Mục tiêu

Tiêu đề:

```text
1. MỤC TIÊU
```

Nội dung:

- Xây dựng hệ thống web hỗ trợ quản lý nhà thi đấu/cơ sở thể thao tại Trường Đại học Trà Vinh.
- Số hóa quy trình đăng ký đặt sân, xét duyệt lịch, theo dõi lịch sử dụng và bảo trì.
- Hỗ trợ cán bộ quản lý thống kê tần suất sử dụng, doanh thu, chi phí và tình trạng cơ sở vật chất.
- Cung cấp giao diện công khai để người dùng tra cứu sân, xem lịch trống và gửi yêu cầu đặt lịch.

### Khối 2 - Chức năng chính

Tiêu đề:

```text
2. CHỨC NĂNG CHÍNH
```

Chia 3 nhóm:

```text
NGƯỜI DÙNG
- Xem thông tin sân, khung giờ, giá thuê và trạng thái sử dụng.
- Kiểm tra lịch trống và gửi yêu cầu đặt sân trực tuyến.
- Theo dõi lịch sử đặt sân và trạng thái xử lý.

CÁN BỘ QUẢN LÝ
- Duyệt, từ chối, hủy hoặc cập nhật yêu cầu đặt lịch.
- Quản lý sân, cơ sở vật chất, bảo trì, doanh thu và liên hệ.
- Theo dõi dashboard thống kê phục vụ vận hành.

QUẢN TRỊ VIÊN
- Quản lý tài khoản, vai trò và trạng thái người dùng.
- Quản lý tin tức, voucher, dữ liệu mẫu và cấu hình hệ thống.
- Kiểm soát quyền truy cập theo vai trò.
```

### Khối 3 - Công nghệ sử dụng

Tiêu đề:

```text
3. CÔNG NGHỆ SỬ DỤNG
```

Nội dung:

```text
Frontend: React 18, Vite, React Router, Tailwind/CSS
Backend: Node.js, NestJS, REST API, JWT, bcrypt
Database: MongoDB, Mongoose
Kiểm thử API: Postman
Mô hình dữ liệu: DBML, MongoDB document model
Công cụ: GitHub, Visual Studio Code
```

### Khối 4 - Kiến trúc hệ thống

Tiêu đề:

```text
4. KIẾN TRÚC HỆ THỐNG
```

Nội dung dạng 3 tầng:

```text
Tầng giao diện
React/Vite cung cấp trang công khai, trang quản trị và dashboard theo vai trò.

Tầng API
NestJS xử lý xác thực, phân quyền, nghiệp vụ đặt lịch, bảo trì, doanh thu, tin tức và voucher.

Tầng dữ liệu
MongoDB lưu trữ users, facilities, bookings, maintenance, revenue, news, contacts và vouchers.
```

Gợi ý minh họa: sơ đồ luồng User/Admin -> Frontend -> Backend API -> MongoDB.

### Khối 5 - Kết quả đạt được

Tiêu đề:

```text
5. KẾT QUẢ ĐẠT ĐƯỢC
```

Nội dung:

- Hoàn thiện hệ thống web gồm backend API và frontend quản trị/công khai.
- Xây dựng các module: đăng nhập, phân quyền, quản lý sân, đặt lịch, xét duyệt, bảo trì, doanh thu, tin tức, liên hệ và voucher.
- Tích hợp dữ liệu mẫu phục vụ demo nhanh.
- Cung cấp Postman collection để kiểm thử API.
- Giao diện responsive, phù hợp cho cán bộ quản lý và người dùng đặt sân.

### Khối 6 - Kết luận và hướng phát triển

Tiêu đề:

```text
6. KẾT LUẬN & HƯỚNG PHÁT TRIỂN
```

Kết luận:

- Hệ thống giúp giảm thao tác thủ công trong quản lý lịch sử dụng nhà thi đấu.
- Dữ liệu được tập trung, dễ tra cứu và hỗ trợ thống kê vận hành.
- Quy trình đặt lịch, duyệt lịch và theo dõi bảo trì rõ ràng hơn.

Hướng phát triển:

- Tích hợp thanh toán trực tuyến và thông báo email/Zalo.
- Bổ sung ứng dụng di động cho người dùng đặt sân.
- Mở rộng cho nhiều cơ sở thể thao trong toàn trường.
- Bổ sung báo cáo nâng cao và xuất file Excel/PDF.

### Footer

Đặt thành một dải ngang cuối poster:

```text
GVHD: ThS. ........................................
Sinh viên thực hiện: ........................................
MSSV: ........................................
Lớp: DA22TT...
Năm học: 2025 - 2026
```

## 3. Gợi ý bố cục trực quan theo mẫu

- Nền tổng thể màu trắng/xám rất nhạt.
- Header dùng mảng xanh nhạt bo góc ở góc trái cho tên trường/khoa.
- Tiêu đề chính đặt bên phải ảnh chụp giao diện, chữ đậm màu đen/xanh đậm.
- Một khối xanh đậm ở bên trái cho `Mục tiêu`, chữ trắng, dùng icon dấu check.
- Một khối nhỏ xanh đậm bên dưới cho `Công nghệ sử dụng`.
- Cột giữa/phải dùng nhiều card trắng viền xanh nhạt cho `Chức năng chính`, `Kiến trúc`, `Kết quả đạt được`.
- Khối `Kết luận` dùng nền xanh đậm để tạo điểm nhấn.
- Footer dùng nền xanh nhạt, chữ đậm vừa phải.

## 4. Prompt Canva AI bản đầy đủ

```text
Thiết kế poster học thuật khổ A1 dọc 594 x 841 mm bằng tiếng Việt, phong cách hiện đại, công nghệ, rõ ràng, chuyên nghiệp, dành cho đồ án tốt nghiệp ngành Công nghệ thông tin.

Chủ đề poster: "XÂY DỰNG HỆ THỐNG QUẢN LÝ NHÀ THI ĐẤU ĐẠI HỌC TRÀ VINH"
Tên hệ thống: "TVU Sportify"
Thông điệp phụ: "Số hóa quy trình đặt lịch, quản lý cơ sở vật chất và thống kê vận hành"

Bố cục tham khảo:
- Nền trắng hoặc xám rất nhạt.
- Góc trên trái có khối bo góc màu xanh nhạt chứa thông tin:
  "TRƯỜNG ĐẠI HỌC TRÀ VINH"
  "TRƯỜNG KỸ THUẬT VÀ CÔNG NGHỆ"
  "KHOA CÔNG NGHỆ THÔNG TIN"
- Phần đầu poster chia 2 cột: bên trái là mockup ảnh giao diện web quản lý sân/đặt lịch/dashboard, bên phải là tiêu đề lớn in đậm.
- Sử dụng màu chủ đạo xanh dương đậm, xanh cyan, trắng, xám nhạt; thêm màu nhấn xanh lá/cam nhẹ.
- Dùng icon nhỏ dạng check, dashboard, calendar, database, user, shield, chart.

Nội dung các khối:

1. MỤC TIÊU
- Xây dựng hệ thống web hỗ trợ quản lý nhà thi đấu/cơ sở thể thao tại Trường Đại học Trà Vinh.
- Số hóa quy trình đăng ký đặt sân, xét duyệt lịch, theo dõi lịch sử dụng và bảo trì.
- Hỗ trợ cán bộ quản lý thống kê tần suất sử dụng, doanh thu, chi phí và tình trạng cơ sở vật chất.
- Cung cấp giao diện công khai để người dùng tra cứu sân, xem lịch trống và gửi yêu cầu đặt lịch.

2. CHỨC NĂNG CHÍNH
NGƯỜI DÙNG:
- Xem thông tin sân, khung giờ, giá thuê và trạng thái sử dụng.
- Kiểm tra lịch trống và gửi yêu cầu đặt sân trực tuyến.
- Theo dõi lịch sử đặt sân và trạng thái xử lý.
CÁN BỘ QUẢN LÝ:
- Duyệt, từ chối, hủy hoặc cập nhật yêu cầu đặt lịch.
- Quản lý sân, cơ sở vật chất, bảo trì, doanh thu và liên hệ.
- Theo dõi dashboard thống kê phục vụ vận hành.
QUẢN TRỊ VIÊN:
- Quản lý tài khoản, vai trò và trạng thái người dùng.
- Quản lý tin tức, voucher, dữ liệu mẫu và cấu hình hệ thống.
- Kiểm soát quyền truy cập theo vai trò.

3. CÔNG NGHỆ SỬ DỤNG
Frontend: React 18, Vite, React Router, Tailwind/CSS
Backend: Node.js, NestJS, REST API, JWT, bcrypt
Database: MongoDB, Mongoose
Kiểm thử API: Postman
Mô hình dữ liệu: DBML, MongoDB document model
Công cụ: GitHub, Visual Studio Code

4. KIẾN TRÚC HỆ THỐNG
Tầng giao diện: React/Vite cung cấp trang công khai, trang quản trị và dashboard theo vai trò.
Tầng API: NestJS xử lý xác thực, phân quyền, nghiệp vụ đặt lịch, bảo trì, doanh thu, tin tức và voucher.
Tầng dữ liệu: MongoDB lưu trữ users, facilities, bookings, maintenance, revenue, news, contacts và vouchers.

5. KẾT QUẢ ĐẠT ĐƯỢC
- Hoàn thiện hệ thống web gồm backend API và frontend quản trị/công khai.
- Xây dựng các module: đăng nhập, phân quyền, quản lý sân, đặt lịch, xét duyệt, bảo trì, doanh thu, tin tức, liên hệ và voucher.
- Tích hợp dữ liệu mẫu phục vụ demo nhanh.
- Cung cấp Postman collection để kiểm thử API.
- Giao diện responsive, phù hợp cho cán bộ quản lý và người dùng đặt sân.

6. KẾT LUẬN & HƯỚNG PHÁT TRIỂN
- Hệ thống giúp giảm thao tác thủ công trong quản lý lịch sử dụng nhà thi đấu.
- Dữ liệu được tập trung, dễ tra cứu và hỗ trợ thống kê vận hành.
- Hướng phát triển: tích hợp thanh toán trực tuyến, thông báo email/Zalo, ứng dụng di động, báo cáo nâng cao và mở rộng cho nhiều cơ sở thể thao.

Footer cuối poster:
"GVHD: ThS. ........................................"
"Sinh viên thực hiện: ........................................"
"MSSV: ........................................"
"Lớp: DA22TT..."
"Năm học: 2025 - 2026"

Yêu cầu trình bày:
- Poster phải dễ đọc khi in A1.
- Tiêu đề lớn, rõ, không quá nhiều chữ trong một ô.
- Dùng các card bo góc nhẹ, viền xanh nhạt, bóng đổ rất nhẹ.
- Không dùng quá nhiều hiệu ứng.
- Bố cục cân đối giống poster đồ án công nghệ: có mockup giao diện, các khối mục tiêu, chức năng, công nghệ, kiến trúc, kết quả, kết luận, tài liệu/thông tin sinh viên.
```

## 5. Prompt Canva AI bản ngắn

```text
Tạo poster A1 dọc bằng tiếng Việt cho đồ án tốt nghiệp CNTT, chủ đề "Xây dựng hệ thống quản lý nhà thi đấu Đại học Trà Vinh - TVU Sportify". Phong cách hiện đại, học thuật, công nghệ; màu chủ đạo xanh dương đậm, xanh cyan, trắng, xám nhạt; có mockup giao diện web quản lý đặt sân/dashboard ở phần đầu. Bố cục gồm header tên Trường Đại học Trà Vinh - Trường Kỹ thuật và Công nghệ - Khoa CNTT, tiêu đề lớn, các khối: Mục tiêu, Chức năng chính, Công nghệ sử dụng, Kiến trúc hệ thống, Kết quả đạt được, Kết luận & hướng phát triển, footer thông tin GVHD và sinh viên. Dùng card bo góc nhẹ, icon check/calendar/database/chart/user/shield, chữ rõ ràng, phù hợp in khổ A1.
```
