# DE CUONG CHI TIET DO AN TOT NGHIEP NGANH CONG NGHE THONG TIN

## Thong tin chung
- Ho ten sinh vien: ..............................................................
- MSSV: ..............................................................
- Lop: ..............................................................
- Khoa: ..............................................................

- Ten de tai: Xay dung he thong quan ly nha thi dau Dai hoc Tra Vinh

## 1. Muc tieu cua de tai
### 1.1 Muc tieu tong quat
Xay dung mot he thong web quan ly nha thi dau Dai hoc Tra Vinh theo huong chuyen doi so, giup quan ly tap trung lich su dung san/phong/khu vuc thi dau, quy trinh dang ky va xet duyet lich dat, theo doi co so vat chat va thiet bi, quan ly thu chi van hanh, va cung cap thong ke ho tro ra quyet dinh.

### 1.2 Muc tieu cu the
1. Xay dung module quan ly danh muc nha thi dau gom khu vuc, san, phong, khung gio hoat dong, dinh muc suc chua.
2. Xay dung module dang ky dat san truc tuyen cho nguoi dung noi bo, cho phep nhap muc dich su dung, don vi su dung, thoi gian su dung.
3. Xay dung module xet duyet dat lich cho can bo quan ly, co xu ly trang thai cho duyet, phe duyet, tu choi, huy lich.
4. Xay dung module tra cuu lich trong, lich da dat va lich bao tri theo ngay/tuan/thang.
5. Xay dung module quan ly thiet bi the thao, theo doi tinh trang su dung, hu hong, bao tri dinh ky.
6. Xay dung module quan ly tai chinh noi bo gom khoan thu (thue san, dich vu) va khoan chi (bao tri, van hanh).
7. Xay dung dashboard thong ke tan suat su dung, doanh thu, chi phi theo moc thoi gian.
8. Trien khai phan quyen theo vai tro: Quan tri vien, Can bo quan ly, Nguoi dang ky.
9. Dam bao he thong co tinh bao mat co ban, de su dung, de mo rong va phu hop thuc te nha truong.

### 1.3 San pham dau ra ky vong
1. Bo ma nguon he thong day du (frontend + backend + database).
2. Co so du lieu va bo du lieu mau phuc vu demo.
3. Tai lieu phan tich thiet ke, tai lieu huong dan cai dat va su dung.
4. Bao cao do an va slide bao ve.

## 2. Noi dung thuc hien
### 2.1 Khao sat va phan tich nghiep vu
1. Khao sat quy trinh quan ly nha thi dau hien tai tai don vi.
2. Thu thap yeu cau tu nhom doi tuong: can bo quan ly, nguoi dang ky, bo phan tai vu lien quan.
3. Phan tich bat cap cua cach quan ly thu cong (trung lich, kho theo doi, thieu thong ke).
4. Dac ta yeu cau chuc nang va phi chuc nang.

### 2.2 Phan tich he thong
1. Xac dinh tac nhan he thong va use case tong quat.
2. Ve luong nghiep vu chinh: dang ky, xet duyet, su dung, bao tri, thu chi.
3. Xay dung quy tac nghiep vu:
- Khong cho phep trung lich tren cung tai nguyen va cung thoi diem.
- Lich bao tri co do uu tien cao hon lich dat thong thuong.
- Moi yeu cau dat lich phai duoc gan voi don vi va muc dich su dung.

### 2.3 Thiet ke he thong
1. Thiet ke kien truc tong the theo mo hinh client-server:
- Frontend: ReactJS.
- Backend API: Node.js + Express.js.
- Database: MongoDB + Mongoose.
2. Thiet ke CSDL theo huong tai lieu (document model), bao gom cac collection chinh:
- users, roles, units
- facilities, venues, schedules, bookingRequests
- equipments, maintenanceLogs
- revenues, expenses, notifications, auditLogs
3. Thiet ke giao dien nguoi dung:
- Man hinh dang nhap/dang xuat
- Man hinh dashboard
- Man hinh lich dat (calendar)
- Man hinh quan ly yeu cau dat
- Man hinh quan ly thiet bi/bao tri
- Man hinh quan ly thu chi
- Man hinh bao cao thong ke

### 2.4 Xay dung va hoan thien he thong
1. Xay dung API xac thuc va phan quyen (JWT, role-based access control).
2. Xay dung API CRUD cho cac module danh muc, dat lich, bao tri, thu chi.
3. Xay dung co che kiem tra xung dot lich phia backend truoc khi tao lich dat.
4. Xay dung frontend React cho tung module theo vai tro nguoi dung.
5. Tich hop bieu do thong ke doanh thu va tan suat su dung.

### 2.5 Kiem thu, danh gia va trien khai thu nghiem
1. Kiem thu don vi cho cac ham nghiep vu quan trong.
2. Kiem thu tich hop API va giao dien.
3. Kiem thu nghiem thu theo kich ban nghiep vu thuc te.
4. Danh gia hieu qua qua cac chi so: toc do xu ly, do chinh xac lich, do day du bao cao.
5. Dong goi he thong de demo (co the dung Docker Compose cho moi truong thu nghiem).

## 3. Phuong phap thuc hien
### 3.1 Phuong phap nghien cuu
1. Nghien cuu tai lieu ve he thong thong tin quan ly, dat lich tai nguyen, va quan tri van hanh co so the thao.
2. Khao sat thuc te tai don vi (phong van can bo quan ly, thu thap bieu mau dang ky hien co).
3. Phan tich va mo hinh hoa nghiep vu bang use case, activity, sequence (neu can).

### 3.2 Phuong phap phat trien phan mem
Ap dung Agile theo sprint ngan 1 tuan de de dang dieu chinh theo phan hoi thuc te:
1. Lap backlog chuc nang theo muc do uu tien.
2. Chia nho task tung sprint: phan tich, code, test, review.
3. Nghiem thu tung module theo tieu chi ro rang.

### 3.3 Cong nghe, cong cu va moi truong su dung
1. Ngon ngu lap trinh:
- JavaScript/TypeScript (uu tien TypeScript neu dam bao tien do).
2. Backend:
- Node.js, Express.js, Mongoose, JWT, bcrypt.
3. Frontend:
- ReactJS, React Router, Axios, UI library (Ant Design hoac Material UI), FullCalendar.
4. Co so du lieu:
- MongoDB (MongoDB Atlas hoac local).
5. Cong cu phat trien:
- Visual Studio Code, Git/GitHub, Postman, draw.io.
6. Kiem thu:
- Jest (backend), React Testing Library (muc co ban neu du thoi gian).
7. Trien khai thu nghiem:
- Docker/Docker Compose (khuyen nghi) hoac chay local.

### 3.4 Dinh huong bao mat va chat luong
1. Xac thuc JWT va phan quyen theo role.
2. Ma hoa mat khau voi bcrypt.
3. Kiem tra du lieu dau vao va xu ly loi API.
4. Ghi nhat ky thao tac quan trong de truy vet.
5. Sao luu du lieu dinh ky.

## 4. Bo cuc de tai
### Chuong 1. Gioi thieu de tai
- Ly do chon de tai.
- Muc tieu, doi tuong, pham vi nghien cuu.
- Y nghia khoa hoc va thuc tien.

### Chuong 2. Co so ly thuyet va cong nghe lien quan
- Tong quan he thong quan ly dat lich tai nguyen.
- Co so ly thuyet ve kien truc web, API REST, RBAC.
- Tong quan Node.js, React, MongoDB va cong nghe phu tro.

### Chuong 3. Phan tich va thiet ke he thong
- Phan tich yeu cau chuc nang, phi chuc nang.
- Mo hinh use case, luong nghiep vu.
- Thiet ke CSDL va thiet ke API.
- Thiet ke giao dien va thiet ke phan quyen.

### Chuong 4. Cai dat va xay dung chuong trinh
- Mo ta moi truong cai dat.
- Trinh bay cac module da phat trien.
- Mo ta cac thuat toan/nghiep vu quan trong (kiem tra trung lich, tinh doanh thu).

### Chuong 5. Kiem thu, danh gia ket qua va huong phat trien
- Kich ban kiem thu va ket qua.
- Danh gia muc do dat muc tieu.
- Han che va huong phat trien tiep theo.

## 5. Tai lieu tham khao
[1] I. Sommerville, *Software Engineering*, 10th ed. Boston, MA, USA: Pearson, 2016.
[2] R. S. Pressman and B. R. Maxim, *Software Engineering: A Practitioner's Approach*, 9th ed. New York, NY, USA: McGraw-Hill, 2019.
[3] M. Fowler, *Patterns of Enterprise Application Architecture*. Boston, MA, USA: Addison-Wesley, 2002.
[4] NestJS, "NestJS Documentation," [Online]. Available: https://docs.nestjs.com. [Accessed: Jun. 22, 2026].
[5] Node.js, "Node.js Documentation," [Online]. Available: https://nodejs.org/docs. [Accessed: Jun. 22, 2026].
[6] Meta Platforms, Inc., "React Documentation," [Online]. Available: https://react.dev. [Accessed: Jun. 22, 2026].
[7] Vite, "Vite Guide," [Online]. Available: https://vite.dev/guide/. [Accessed: Jun. 22, 2026].
[8] Remix Software, Inc., "React Router Documentation," [Online]. Available: https://reactrouter.com. [Accessed: Jun. 22, 2026].
[9] Tailwind Labs, "Tailwind CSS Documentation," [Online]. Available: https://tailwindcss.com/docs. [Accessed: Jun. 22, 2026].
[10] MongoDB, Inc., "MongoDB Manual," [Online]. Available: https://www.mongodb.com/docs/manual/. [Accessed: Jun. 22, 2026].
[11] Mongoose, "Mongoose Documentation," [Online]. Available: https://mongoosejs.com/docs/. [Accessed: Jun. 22, 2026].
[12] Auth0, "Introduction to JSON Web Tokens," [Online]. Available: https://jwt.io/introduction. [Accessed: Jun. 22, 2026].
[13] Passport.js, "Passport.js Documentation," [Online]. Available: https://www.passportjs.org/docs/. [Accessed: Jun. 22, 2026].
[14] OWASP Foundation, "OWASP Top 10 Web Application Security Risks," [Online]. Available: https://owasp.org/www-project-top-ten/. [Accessed: Jun. 22, 2026].
[15] OWASP Foundation, "REST Security Cheat Sheet," [Online]. Available: https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html. [Accessed: Jun. 22, 2026].
[16] Postman, "Postman Learning Center: API Testing and Collections," [Online]. Available: https://learning.postman.com/docs/. [Accessed: Jun. 22, 2026].
[17] MongoDB, Inc., "Schema Design Best Practices for Document Databases," [Online]. Available: https://www.mongodb.com/developer/products/mongodb/mongodb-schema-design-best-practices/. [Accessed: Jun. 22, 2026].
[18] ISO/IEC, *ISO/IEC 25010:2011 Systems and Software Engineering - Systems and Software Quality Requirements and Evaluation (SQuaRE) - System and Software Quality Models*. Geneva, Switzerland: International Organization for Standardization, 2011.
[19] Bo Thong tin va Truyen thong, *Tai lieu huong dan chuyen doi so trong co quan, to chuc va don vi su nghiep cong lap*. Viet Nam: Bo Thong tin va Truyen thong.
[20] Truong Dai hoc Tra Vinh, *Cac bieu mau, quy dinh va quy trinh thuc te ve dang ky, quan ly, su dung nha thi dau/co so the thao*. Tra Vinh, Viet Nam: Tai lieu khao sat noi bo.

## 6. Ke hoach thuc hien de tai
Thoi gian thuc hien: tu 20/04/2026 den 28/06/2026.

| Tuan | Tu ngay - den ngay | Cong viec thuc hien | Ghi chu |
|---|---|---|---|
| 1 | 20/04/2026 - 26/04/2026 | Xac dinh de tai chi tiet, thu thap tai lieu nen, lap de cuong so bo, thong nhat yeu cau voi GVHD. | Hoan thanh ban de cuong lan 1 |
| 2 | 27/04/2026 - 03/05/2026 | Khao sat nghiep vu thuc te, liet ke doi tuong su dung, xay dung danh sach yeu cau chuc nang va phi chuc nang. | Bien ban khao sat |
| 3 | 04/05/2026 - 10/05/2026 | Phan tich use case, ve luong nghiep vu chinh, dac ta quy tac dat lich, xet duyet, bao tri. | Tai lieu phan tich nghiep vu |
| 4 | 11/05/2026 - 17/05/2026 | Thiet ke CSDL MongoDB (collection, relationship logic), thiet ke API REST, thiet ke phan quyen RBAC. | Chot thiet ke he thong |
| 5 | 18/05/2026 - 24/05/2026 | Khoi tao du an backend Node.js + Express + MongoDB; cai dat xac thuc JWT; xay dung module nguoi dung, vai tro, danh muc san/phong. | Backend nen hoat dong |
| 6 | 25/05/2026 - 31/05/2026 | Xay dung module dat lich va xet duyet; tich hop kiem tra xung dot lich; API tra cuu lich trong. | Hoan thanh logic cot loi |
| 7 | 01/06/2026 - 07/06/2026 | Xay dung frontend React: dang nhap, dashboard, lich dat theo calendar, form dang ky dat lich, man hinh xet duyet. | Frontend module chinh |
| 8 | 08/06/2026 - 14/06/2026 | Xay dung module thiet bi/bao tri va module thu chi; tich hop giao dien + API; bo sung thong bao trang thai. | Hoan thien chuc nang mo rong |
| 9 | 15/06/2026 - 21/06/2026 | Xay dung bao cao thong ke (tan suat su dung, doanh thu, chi phi); kiem thu tich hop toan he thong; sua loi. | Ban release candidate |
| 10 | 22/06/2026 - 28/06/2026 | Dong goi san pham demo, viet bao cao do an, hoan thien slide, tap duyet bao ve va nop ban hoan chinh. | Hoan tat do an |

## Chu ky xac nhan (dien theo mau Word)
- Vinh Long, ngay ..... thang ..... nam 2026
- Giang vien huong dan: ..............................................................
- Sinh vien thuc hien: ..............................................................
