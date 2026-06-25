# 3.3. Thiet ke kien truc he thong

## 3.3.1. Kien truc tong the

He thong quan ly nha thi dau va dat san the thao Truong Dai hoc Tra Vinh duoc xay dung theo mo hinh **Client - Server**, su dung **ReactJS** cho giao dien nguoi dung, **NestJS** cho xu ly nghiep vu phia may chu, **MongoDB** lam he quan tri co so du lieu va **Mongoose** de mo hinh hoa du lieu. Ngoai ra, he thong tich hop co che xac thuc bang **JWT**, phan quyen theo vai tro bang **RBAC** va ho tro thanh toan chuyen khoan thong qua ma thanh toan ket hop voi webhook tu **SePay**.

Kien truc tong the cua he thong duoc to chuc thanh cac thanh phan chinh gom **Frontend**, **Backend**, **Co so du lieu MongoDB** va **dich vu tich hop ben ngoai**.

- **Frontend** chiu trach nhiem hien thi giao dien, tiep nhan thao tac tu nguoi dung va gui yeu cau den Backend thong qua RESTful API.
- **Backend** thuc hien xu ly nghiep vu, xac thuc nguoi dung, phan quyen truy cap, kiem tra du lieu, xu ly dat san, thanh toan, bao tri, tin tuc, lien he va cung cap cac dich vu API cho Frontend.
- **MongoDB** luu tru toan bo du lieu cua he thong nhu tai khoan, san the thao, phieu dat san, lich bao tri, voucher, doanh thu, tin tuc va yeu cau lien he.
- **SePay** duoc tich hop de ho tro kiem tra giao dich chuyen khoan va gui webhook ve he thong khi co giao dich thanh toan hop le.

Ve tong the, he thong TVU Sportify phuc vu hai nhom giao dien chinh la **giao dien cong khai** va **giao dien quan tri noi bo**. Giao dien cong khai cho phep nguoi dung xem thong tin san, xem lich san, doc tin tuc, gui lien he, dang ky, dang nhap va tao phieu dat san. Giao dien quan tri noi bo danh cho Manager va Admin de quan ly san, lich dat san, bao tri, tin tuc, voucher, doanh thu, tai khoan va yeu cau lien he.

Luong xu ly tong quat cua he thong duoc thuc hien nhu sau:

1. Nguoi dung truy cap he thong thong qua trinh duyet web.
2. Frontend ReactJS hien thi cac trang chuc nang tuong ung voi vai tro cua nguoi dung.
3. Khi nguoi dung thuc hien thao tac nhu dang nhap, xem san, dat san hoac quan ly du lieu, Frontend gui yeu cau den Backend thong qua RESTful API.
4. Backend NestJS tiep nhan yeu cau, kiem tra du lieu dau vao, xac thuc JWT neu chuc nang yeu cau dang nhap va kiem tra quyen truy cap theo vai tro.
5. Backend xu ly nghiep vu tuong ung, vi du kiem tra san con trong, kiem tra trung lich bao tri, tinh tien dat san, ap dung voucher hoac cap nhat trang thai thanh toan.
6. Backend truy xuat hoac cap nhat du lieu trong MongoDB thong qua cac schema duoc dinh nghia bang Mongoose.
7. Ket qua xu ly duoc tra ve Frontend de hien thi cho nguoi dung.
8. Doi voi thanh toan chuyen khoan, he thong sinh ma thanh toan dang `TVUxxxxxxxx`; khi SePay gui webhook, Backend doi chieu ma thanh toan va cap nhat trang thai thanh toan cua phieu dat san.

## 3.3.2. Cac thanh phan chinh trong kien truc

### Frontend

Frontend duoc phat trien bang ReactJS theo huong component-based architecture. Moi trang va moi cum chuc nang duoc tach thanh cac component rieng de tang kha nang tai su dung, de bao tri va thuan tien khi mo rong giao dien.

Frontend dam nhan cac nhiem vu chinh:

- Hien thi giao dien cong khai cho nguoi dung xem san, xem timeline lich san, doc tin tuc, lien he va dat san.
- Hien thi giao dien quan tri cho Manager va Admin xu ly cac nghiep vu noi bo.
- Quan ly trang thai dang nhap, thong tin nguoi dung va token xac thuc.
- Dieu huong giua cac trang bang co che routing cua React.
- Goi API den Backend va hien thi ket qua tra ve.
- Kiem tra mot so du lieu dau vao co ban truoc khi gui len may chu.

Cac nhom giao dien chinh cua Frontend bao gom:

- Trang chu, gioi thieu va lien he.
- Trang danh sach san, chi tiet san va timeline lich san.
- Trang dat san va tra cuu thanh toan.
- Trang dang nhap, dang ky va lich su dat san cua nguoi dung.
- Trang dashboard quan tri.
- Trang quan ly san, phieu dat san, lich bao tri, voucher, doanh thu, tin tuc, lien he va tai khoan.

### Backend

Backend duoc xay dung bang NestJS theo kien truc module, trong do moi nhom nghiep vu duoc tach thanh module rieng. Cach to chuc nay giup ma nguon ro rang, de kiem soat pham vi chuc nang va thuan tien khi bo sung cac module moi.

Backend dam nhan cac nhiem vu chinh:

- Cung cap RESTful API cho Frontend.
- Xac thuc nguoi dung bang JWT.
- Phan quyen truy cap theo vai tro admin, manager va requester.
- Xu ly nghiep vu dat san, kiem tra xung dot lich va cap nhat trang thai phieu.
- Quan ly san, lich bao tri, voucher, doanh thu, tin tuc va lien he.
- Tinh toan so tien thanh toan, sinh ma thanh toan va xu ly webhook SePay.
- Giao tiep voi MongoDB thong qua Mongoose schema.
- Tra ve du lieu va thong bao loi theo dinh dang thong nhat cho Frontend.

Trong Backend, cac lop xu ly co the duoc mo ta nhu sau:

- **Controller Layer**: tiep nhan request tu client va tra response.
- **Service Layer**: chua logic nghiep vu chinh cua he thong.
- **Guard/Middleware Layer**: xu ly xac thuc JWT, phan quyen vai tro va bao ve API noi bo.
- **Model/Schema Layer**: dinh nghia cau truc du lieu va thao tac voi MongoDB.
- **Integration Layer**: xu ly cac ket noi voi dich vu ben ngoai nhu SePay.

### Co so du lieu MongoDB

MongoDB duoc su dung de luu tru du lieu cho toan bo he thong. Du lieu duoc mo hinh hoa bang Mongoose schema, phu hop voi dac thu cua he thong web co nhieu loai du lieu nghiep vu va can linh hoat khi mo rong.

Cac nhom du lieu chinh bao gom:

- **Users**: luu thong tin tai khoan, mat khau da ma hoa, vai tro va trang thai hoat dong.
- **Facilities**: luu thong tin san the thao, khu vuc, loai san, suc chua, gia theo gio, hinh anh, trang thai va quan he san cha/con.
- **Bookings**: luu phieu dat san, thong tin nguoi dat, thoi gian dat, trang thai duyet va trang thai thanh toan.
- **Maintenance**: luu lich bao tri san, thoi gian bao tri va trang thai thuc hien.
- **Vouchers**: luu ma giam gia, thoi gian hieu luc, so luot su dung va trang thai.
- **Revenue**: luu cac khoan doanh thu theo danh muc va thoi diem phat sinh.
- **Contact Requests**: luu yeu cau lien he, phan hoi va trang thai xu ly.
- **News Categories** va **News**: luu danh muc tin tuc va bai viet tin tuc hien thi tren he thong.

### Dich vu tich hop SePay

SePay duoc tich hop de ho tro quy trinh thanh toan chuyen khoan ngan hang. Khi nguoi dung chon phuong thuc thanh toan chuyen khoan, he thong sinh ma thanh toan rieng cho phieu dat san. Nguoi dung su dung ma nay khi chuyen khoan de he thong co the doi chieu giao dich.

Luong tich hop SePay gom cac buoc:

1. He thong tao phieu dat san va sinh ma thanh toan.
2. Nguoi dung thuc hien chuyen khoan theo thong tin ngan hang duoc cung cap.
3. SePay gui webhook ve Backend khi phat sinh giao dich.
4. Backend kiem tra ma thanh toan, so tien va thong tin giao dich.
5. Neu giao dich hop le, he thong cap nhat trang thai thanh toan cua phieu dat san thanh `paid`.

## 3.3.3. Kien truc phan quyen va bao mat

He thong su dung JWT de xac thuc nguoi dung sau khi dang nhap thanh cong. Token duoc Frontend luu tru va gui kem trong cac request can xac thuc. Backend kiem tra token, xac dinh danh tinh nguoi dung va ap dung phan quyen theo vai tro.

Cac vai tro chinh trong he thong bao gom:

- **Nguoi dung cong khai**: xem thong tin san, xem tin tuc, gui lien he, tao phieu dat san va tra cuu thanh toan.
- **Requester**: dang nhap, tao phieu dat san, xem lich su dat san va huy phieu cua minh neu duoc phep.
- **Manager**: quan ly san, phieu dat san, lich bao tri, voucher, doanh thu, dashboard, tin tuc va yeu cau lien he.
- **Admin**: co toan quyen cua Manager va duoc phep quan ly tai khoan, phan quyen, khoa/mo tai khoan va thuc hien cac thao tac quan tri cao nhat.

Co che phan quyen giup he thong ngan chan nguoi dung truy cap trai phep vao cac API noi bo, dong thoi dam bao moi nhom nguoi dung chi duoc thao tac trong pham vi chuc nang duoc cap.

## 3.3.4. Luong nghiep vu dat san trong kien truc tong the

Chuc nang dat san la mot trong nhung luong nghiep vu trung tam cua he thong. Luong xu ly dat san duoc thuc hien qua nhieu thanh phan trong kien truc:

1. Nguoi dung chon san va khung gio tren Frontend.
2. Frontend gui thong tin san, thoi gian bat dau, thoi gian ket thuc va thong tin nguoi dat den Backend.
3. Backend kiem tra san co ton tai va dang hoat dong hay khong.
4. Backend kiem tra thoi gian dat co hop le hay khong, dong thoi khong cho dat san trong qua khu.
5. Backend kiem tra xung dot voi cac phieu dat san dang `pending` hoac `approved`.
6. Backend kiem tra xung dot voi lich bao tri dang `scheduled` hoac `in_progress`.
7. Neu co voucher, Backend kiem tra tinh hop le cua voucher va tinh lai so tien.
8. Backend tao phieu dat san voi trang thai ban dau la `pending`.
9. Neu thanh toan bang chuyen khoan, Backend sinh ma thanh toan dang `TVUxxxxxxxx`.
10. Frontend hien thi ket qua tao phieu va thong tin thanh toan cho nguoi dung.
11. Manager vao giao dien quan tri de duyet, tu choi, cap nhat hoac huy phieu dat san.

Luong xu ly nay giup han che tinh trang trung lich, dam bao lich bao tri duoc uu tien khoa khung gio va giup can bo quan ly co cong cu xu ly phieu dat san tap trung.

## 3.3.5. Danh gia kien truc

Kien truc Client - Server ket hop ReactJS, NestJS va MongoDB phu hop voi yeu cau cua he thong TVU Sportify. Viec tach rieng Frontend, Backend va Co so du lieu giup cac thanh phan co the phat trien, kiem thu va bao tri doc lap. Backend duoc to chuc theo module giup mo rong cac chuc nang moi nhu thong bao tu dong, tich hop cong thanh toan truc tuyen, ung dung mobile hoac audit log trong cac giai do tiep theo.

Kien truc nay cung dap ung tot yeu cau phan quyen theo vai tro, dam bao cac chuc nang quan tri chi danh cho nguoi dung noi bo co quyen phu hop. Dong thoi, viec su dung RESTful API giup he thong de tich hop voi cac nen tang khac trong tuong lai.

Nhin chung, kien truc tong the cua TVU Sportify dam bao cac yeu cau quan trong ve kha nang mo rong, tinh bao tri, tinh bao mat va kha nang dap ung cac nghiep vu quan ly nha thi dau, dat san the thao, thanh toan, bao tri, thong ke va ho tro nguoi dung.
