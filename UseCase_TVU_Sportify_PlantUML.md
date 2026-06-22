# USE CASE TONG THE VA PHAN RA - TVU SPORTIFY

Tai lieu nay gom:

- Ma PlantUML ve so do use case tong the.
- Ma PlantUML phan ra theo tung nhom chuc nang lon.
- Bang dac ta ngan gon cho cac use case chinh.

## 1. Use case tong the

```plantuml
@startuml TVU_Sportify_UseCase_TongThe
left to right direction
skinparam packageStyle rectangle
skinparam actorStyle awesome
skinparam shadowing false

actor "Nguoi dung cong khai" as Guest
actor "Requester\n(Nguoi dat san)" as Requester
actor "Manager\n(Can bo quan ly)" as Manager
actor "Admin\n(Quan tri vien)" as Admin
actor "SePay" as SePay

Requester --|> Guest
Manager --|> Requester
Admin --|> Manager

rectangle "He thong TVU Sportify" {
  package "Cong khai" {
    usecase "Xem trang chu/\ngioi thieu" as UC_ViewIntro
    usecase "Xem danh sach san" as UC_ViewFacilities
    usecase "Xem timeline lich san" as UC_ViewTimeline
    usecase "Xem tin tuc" as UC_ViewNews
    usecase "Xem chi tiet tin tuc" as UC_ViewNewsDetail
    usecase "Gui yeu cau lien he" as UC_SendContact
    usecase "Tra cuu lien he" as UC_TrackContact
    usecase "Dang ky tai khoan" as UC_Register
    usecase "Dang nhap" as UC_Login
  }

  package "Dat san va thanh toan" {
    usecase "Tao phieu dat san" as UC_CreateBooking
    usecase "Kiem tra lich trong" as UC_CheckAvailability
    usecase "Ap dung voucher" as UC_ApplyVoucher
    usecase "Tao ma thanh toan" as UC_CreatePaymentCode
    usecase "Tra cuu trang thai\nthanh toan" as UC_CheckPayment
    usecase "Nhan webhook SePay" as UC_SepayWebhook
    usecase "Xem lich su dat san" as UC_MyBookings
    usecase "Huy phieu cua minh" as UC_CancelOwnBooking
  }

  package "Quan tri dat san" {
    usecase "Quan ly phieu dat san" as UC_ManageBookings
    usecase "Duyet phieu dat san" as UC_ApproveBooking
    usecase "Tu choi phieu dat san" as UC_RejectBooking
    usecase "Cap nhat/Huy phieu" as UC_UpdateBooking
  }

  package "Quan ly tai nguyen" {
    usecase "Quan ly san" as UC_ManageFacilities
    usecase "Quan ly lich bao tri" as UC_ManageMaintenance
    usecase "Quan ly voucher" as UC_ManageVoucher
    usecase "Quan ly doanh thu" as UC_ManageRevenue
    usecase "Xem dashboard/\nthong ke" as UC_Dashboard
  }

  package "Noi dung va ho tro" {
    usecase "Quan ly danh muc tin tuc" as UC_ManageNewsCategories
    usecase "Quan ly bai viet tin tuc" as UC_ManageNews
    usecase "Xu ly yeu cau lien he" as UC_HandleContact
  }

  package "Quan tri he thong" {
    usecase "Quan ly tai khoan" as UC_ManageUsers
    usecase "Phan quyen vai tro" as UC_AssignRole
    usecase "Khoa/Mo tai khoan" as UC_ToggleUser
  }
}

Guest --> UC_ViewIntro
Guest --> UC_ViewFacilities
Guest --> UC_ViewTimeline
Guest --> UC_ViewNews
Guest --> UC_ViewNewsDetail
Guest --> UC_SendContact
Guest --> UC_TrackContact
Guest --> UC_Register
Guest --> UC_Login
Guest --> UC_CreateBooking
Guest --> UC_CheckPayment

Requester --> UC_CreateBooking
Requester --> UC_MyBookings
Requester --> UC_CancelOwnBooking
Requester --> UC_SendContact
Requester --> UC_TrackContact

Manager --> UC_ManageBookings
Manager --> UC_ManageFacilities
Manager --> UC_ManageMaintenance
Manager --> UC_ManageVoucher
Manager --> UC_ManageRevenue
Manager --> UC_Dashboard
Manager --> UC_ManageNewsCategories
Manager --> UC_ManageNews
Manager --> UC_HandleContact

Admin --> UC_ManageUsers
Admin --> UC_AssignRole
Admin --> UC_ToggleUser
Admin --> UC_ManageNewsCategories
Admin --> UC_ManageNews

SePay --> UC_SepayWebhook

UC_CreateBooking ..> UC_CheckAvailability : <<include>>
UC_CreateBooking ..> UC_ApplyVoucher : <<extend>>
UC_CreateBooking ..> UC_CreatePaymentCode : <<extend>>
UC_ManageBookings ..> UC_ApproveBooking : <<include>>
UC_ManageBookings ..> UC_RejectBooking : <<include>>
UC_ManageBookings ..> UC_UpdateBooking : <<include>>
UC_SepayWebhook ..> UC_CheckPayment : <<include>>
UC_ManageUsers ..> UC_AssignRole : <<include>>
UC_ManageUsers ..> UC_ToggleUser : <<include>>
UC_ViewNews ..> UC_ViewNewsDetail : <<extend>>
@enduml
```

## 2. Phan ra nhom Dat san va thanh toan

```plantuml
@startuml TVU_Sportify_UseCase_DatSan_ThanhToan
left to right direction
skinparam packageStyle rectangle
skinparam actorStyle awesome
skinparam shadowing false

actor "Nguoi dung cong khai" as Guest
actor "Requester" as Requester
actor "Manager" as Manager
actor "SePay" as SePay

Requester --|> Guest

rectangle "Dat san va thanh toan" {
  usecase "Chon san" as UC_SelectFacility
  usecase "Chon khung gio" as UC_SelectTime
  usecase "Kiem tra lich trong" as UC_CheckAvailability
  usecase "Nhap thong tin lien he\nva muc dich" as UC_InputInfo
  usecase "Kiem tra voucher" as UC_ValidateVoucher
  usecase "Tinh so tien" as UC_CalcAmount
  usecase "Tao phieu dat san" as UC_CreateBooking
  usecase "Sinh ma thanh toan" as UC_CreatePaymentCode
  usecase "Tra cuu thanh toan" as UC_CheckPayment
  usecase "Nhan webhook SePay" as UC_Webhook
  usecase "Cap nhat trang thai\nthanh toan" as UC_UpdatePayment
  usecase "Duyet/Tu choi phieu" as UC_ReviewBooking
}

Guest --> UC_CreateBooking
Requester --> UC_CreateBooking
Guest --> UC_CheckPayment
Requester --> UC_CheckPayment
Manager --> UC_ReviewBooking
SePay --> UC_Webhook

UC_CreateBooking ..> UC_SelectFacility : <<include>>
UC_CreateBooking ..> UC_SelectTime : <<include>>
UC_CreateBooking ..> UC_CheckAvailability : <<include>>
UC_CreateBooking ..> UC_InputInfo : <<include>>
UC_CreateBooking ..> UC_CalcAmount : <<include>>
UC_CreateBooking ..> UC_ValidateVoucher : <<extend>>
UC_CreateBooking ..> UC_CreatePaymentCode : <<extend>>
UC_Webhook ..> UC_UpdatePayment : <<include>>
@enduml
```

### Bang dac ta nhom Dat san va thanh toan

| Use case | Tac nhan chinh | Muc tieu | Dieu kien tien quyet | Luong xu ly chinh | Ket qua |
|---|---|---|---|---|---|
| Xem timeline lich san | Guest, Requester | Biet san nao da co lich theo ngay/tuan/thang | Co du lieu san va lich dat/bao tri | Chon ngay/khoang ngay, loc nhom san, he thong hien thi lich | Nguoi dung nam duoc khung gio kha dung |
| Tao phieu dat san | Guest, Requester | Gui yeu cau dat san truc tuyen | San ton tai va dang hoat dong | Chon san, chon thoi gian, nhap thong tin, kiem tra xung dot, tinh tien, luu phieu pending | Phieu dat san duoc tao |
| Kiem tra lich trong | He thong | Ngan trung lich dat san/bao tri | Co san va khoang thoi gian can dat | So sanh voi booking pending/approved va maintenance scheduled/in_progress | Tra ve hop le hoac ly do xung dot |
| Ap dung voucher | Guest, Requester | Giam gia cho phieu dat san | Voucher ton tai, active, trong hieu luc | Nhap ma, kiem tra ngay, trang thai, so luot, tinh giam gia | So tien thanh toan duoc cap nhat |
| Tao ma thanh toan | He thong | Dinh danh giao dich chuyen khoan | Phieu dat san dung phuong thuc chuyen khoan | Sinh ma dang TVUxxxxxxxx va gan vao phieu | Nguoi dat co ma de chuyen khoan |
| Tra cuu thanh toan | Guest, Requester | Kiem tra phieu da thanh toan chua | Co ma phieu/ma thanh toan va thong tin xac minh | Nhap ma tra cuu, he thong tim phieu va trang thai | Hien thi trang thai unpaid/pending/paid/failed |
| Nhan webhook SePay | SePay | Tu dong cap nhat thanh toan | SePay gui giao dich hop le | Nhan webhook, doi chieu ma thanh toan/so tien, cap nhat paid | Trang thai thanh toan duoc cap nhat |
| Duyet/Tu choi phieu | Manager | Xu ly yeu cau dat san | Manager da dang nhap, phieu dang pending | Xem chi tiet, kiem tra lich, duyet hoac tu choi kem ghi chu | Phieu chuyen approved/rejected |

## 3. Phan ra nhom Quan ly san va bao tri

```plantuml
@startuml TVU_Sportify_UseCase_San_BaoTri
left to right direction
skinparam packageStyle rectangle
skinparam actorStyle awesome
skinparam shadowing false

actor "Manager" as Manager
actor "Admin" as Admin
Admin --|> Manager

rectangle "Quan ly san va bao tri" {
  usecase "Them san" as UC_AddFacility
  usecase "Cap nhat san" as UC_UpdateFacility
  usecase "Xoa san" as UC_DeleteFacility
  usecase "Quan ly san cha/con" as UC_FacilityTree
  usecase "Cap nhat trang thai san" as UC_FacilityStatus
  usecase "Lap lich bao tri" as UC_AddMaintenance
  usecase "Cap nhat lich bao tri" as UC_UpdateMaintenance
  usecase "Loc lich bao tri" as UC_FilterMaintenance
  usecase "Khoa khung gio bao tri" as UC_BlockMaintenance
}

Manager --> UC_AddFacility
Manager --> UC_UpdateFacility
Manager --> UC_DeleteFacility
Manager --> UC_FacilityTree
Manager --> UC_FacilityStatus
Manager --> UC_AddMaintenance
Manager --> UC_UpdateMaintenance
Manager --> UC_FilterMaintenance

UC_AddMaintenance ..> UC_BlockMaintenance : <<include>>
UC_UpdateMaintenance ..> UC_BlockMaintenance : <<include>>
@enduml
```

### Bang dac ta nhom Quan ly san va bao tri

| Use case | Tac nhan chinh | Muc tieu | Dieu kien tien quyet | Luong xu ly chinh | Ket qua |
|---|---|---|---|---|---|
| Them san | Manager, Admin | Tao moi san/khu vuc the thao | Da dang nhap noi bo | Nhap ten, khu vuc, loai, gia, suc chua, hinh anh, trang thai | San moi duoc luu |
| Cap nhat san | Manager, Admin | Dieu chinh thong tin san | San ton tai | Chon san, sua thong tin, luu thay doi | Thong tin san duoc cap nhat |
| Xoa san | Manager, Admin | Loai bo san khong con dung | San ton tai, duoc phep xoa | Chon san, xac nhan, he thong xoa | San bi xoa khoi danh sach quan ly |
| Quan ly san cha/con | Manager, Admin | Mo ta nhom san va san thanh phan | Co danh sach san | Gan parentFacilityId hoac childFacilityIds | Cau truc san cha/con duoc cap nhat |
| Cap nhat trang thai san | Manager, Admin | Dieu khien san active/maintenance/inactive | San ton tai | Chon trang thai moi, luu | Trang thai san anh huong danh sach cong khai/dat san |
| Lap lich bao tri | Manager, Admin | Ghi nhan thoi gian bao tri | San ton tai | Nhap tieu de, thoi gian, ghi chu, trang thai | Lich bao tri duoc tao va khoa khung gio |
| Cap nhat lich bao tri | Manager, Admin | Theo doi tien do bao tri | Lich bao tri ton tai | Sua thoi gian/trang thai/ghi chu | Lich bao tri duoc cap nhat |
| Khoa khung gio bao tri | He thong | Ngan dat san vao luc bao tri | Lich bao tri scheduled/in_progress | Khi dat san, he thong doi chieu khoang gio bao tri | Phieu trung bao tri bi tu choi |

## 4. Phan ra nhom Quan tri, tai khoan va phan quyen

```plantuml
@startuml TVU_Sportify_UseCase_TaiKhoan
left to right direction
skinparam packageStyle rectangle
skinparam actorStyle awesome
skinparam shadowing false

actor "Guest" as Guest
actor "Requester" as Requester
actor "Manager" as Manager
actor "Admin" as Admin

Requester --|> Guest
Manager --|> Requester
Admin --|> Manager

rectangle "Tai khoan va phan quyen" {
  usecase "Dang ky requester" as UC_Register
  usecase "Dang nhap" as UC_Login
  usecase "Lay thong tin hien tai" as UC_Me
  usecase "Xem lich su cua minh" as UC_MyHistory
  usecase "Tao tai khoan noi bo" as UC_CreateUser
  usecase "Cap nhat vai tro" as UC_UpdateRole
  usecase "Khoa/Mo tai khoan" as UC_ToggleUser
  usecase "Xoa tai khoan" as UC_DeleteUser
}

Guest --> UC_Register
Guest --> UC_Login
Requester --> UC_Me
Requester --> UC_MyHistory
Admin --> UC_CreateUser
Admin --> UC_UpdateRole
Admin --> UC_ToggleUser
Admin --> UC_DeleteUser
@enduml
```

### Bang dac ta nhom Tai khoan va phan quyen

| Use case | Tac nhan chinh | Muc tieu | Dieu kien tien quyet | Luong xu ly chinh | Ket qua |
|---|---|---|---|---|---|
| Dang ky requester | Guest | Tao tai khoan nguoi dat san | Username chua ton tai | Nhap thong tin, he thong validate va tao user role requester | Tai khoan moi duoc tao |
| Dang nhap | Guest, Requester, Manager, Admin | Xac thuc vao he thong | Tai khoan ton tai va active | Nhap username/password, he thong kiem tra passwordHash, cap JWT | Nguoi dung vao dung giao dien theo vai tro |
| Lay thong tin hien tai | Requester, Manager, Admin | Xac dinh nguoi dung dang dang nhap | Co JWT hop le | Goi API /api/auth/me | Tra ve thong tin user va role |
| Xem lich su cua minh | Requester | Theo doi booking/contact da gui | Da dang nhap | He thong loc theo user dang nhap | Hien thi lich su ca nhan |
| Tao tai khoan noi bo | Admin | Cap tai khoan cho can bo | Admin da dang nhap | Nhap username, mat khau, role | Tai khoan manager/admin/requester duoc tao |
| Cap nhat vai tro | Admin | Dieu chinh quyen truy cap | User ton tai | Chon role moi va luu | Quyen nguoi dung thay doi |
| Khoa/Mo tai khoan | Admin | Chan hoac khoi phuc truy cap | User ton tai | Doi isActive | Tai khoan bi khoa hoac duoc mo |
| Xoa tai khoan | Admin | Loai bo tai khoan khong can dung | User ton tai | Xac nhan xoa | Tai khoan bi xoa |

## 5. Phan ra nhom Tin tuc va lien he

```plantuml
@startuml TVU_Sportify_UseCase_TinTuc_LienHe
left to right direction
skinparam packageStyle rectangle
skinparam actorStyle awesome
skinparam shadowing false

actor "Guest" as Guest
actor "Requester" as Requester
actor "Manager" as Manager
actor "Admin" as Admin

Requester --|> Guest
Admin --|> Manager

rectangle "Tin tuc va lien he" {
  usecase "Xem danh sach tin tuc" as UC_ViewNews
  usecase "Loc tin tuc" as UC_FilterNews
  usecase "Xem chi tiet tin" as UC_ViewNewsDetail
  usecase "Quan ly danh muc tin" as UC_ManageCategory
  usecase "Quan ly bai viet" as UC_ManageArticle
  usecase "Xuat ban/An bai viet" as UC_PublishArticle
  usecase "Gui yeu cau lien he" as UC_SendContact
  usecase "Dinh kem tep" as UC_AttachFile
  usecase "Tra cuu yeu cau lien he" as UC_TrackContact
  usecase "Xu ly yeu cau lien he" as UC_HandleContact
  usecase "Phan hoi nguoi dung" as UC_RespondContact
}

Guest --> UC_ViewNews
Guest --> UC_ViewNewsDetail
Guest --> UC_SendContact
Guest --> UC_TrackContact
Requester --> UC_SendContact
Requester --> UC_TrackContact
Manager --> UC_ManageCategory
Manager --> UC_ManageArticle
Manager --> UC_HandleContact
Admin --> UC_ManageCategory
Admin --> UC_ManageArticle

UC_ViewNews ..> UC_FilterNews : <<extend>>
UC_ViewNews ..> UC_ViewNewsDetail : <<extend>>
UC_ManageArticle ..> UC_PublishArticle : <<include>>
UC_SendContact ..> UC_AttachFile : <<extend>>
UC_HandleContact ..> UC_RespondContact : <<include>>
@enduml
```

### Bang dac ta nhom Tin tuc va lien he

| Use case | Tac nhan chinh | Muc tieu | Dieu kien tien quyet | Luong xu ly chinh | Ket qua |
|---|---|---|---|---|---|
| Xem danh sach tin tuc | Guest, Requester | Cap nhat thong bao/su kien/quy dinh | Co bai viet published | Mo trang tin tuc, he thong tai danh sach tin published | Hien thi danh sach tin |
| Loc tin tuc | Guest, Requester | Tim tin theo nhu cau | Co danh sach tin | Loc theo danh muc, tu khoa, noi bat/quan trong | Danh sach tin duoc thu gon |
| Xem chi tiet tin | Guest, Requester | Doc noi dung day du | Tin published ton tai | Chon slug/id, he thong tai chi tiet | Hien thi bai viet chi tiet |
| Quan ly danh muc tin | Manager, Admin | To chuc tin theo nhom | Da dang nhap noi bo | Them/sua/an/hien danh muc; admin co the xoa neu duoc phep | Danh muc tin duoc cap nhat |
| Quan ly bai viet | Manager, Admin | Tao va cap nhat noi dung tin | Da dang nhap noi bo | Nhap tieu de, slug, danh muc, tom tat, noi dung, anh, trang thai | Bai viet duoc luu |
| Xuat ban/An bai viet | Manager, Admin | Kiem soat noi dung cong khai | Bai viet ton tai | Doi trang thai draft/published/hidden | Public chi thay bai published |
| Gui yeu cau lien he | Guest, Requester | Gui cau hoi/ho tro den bo phan quan ly | Thong tin bat buoc hop le | Nhap ho ten, email, phone, subject, detail, file neu co | Yeu cau duoc tao va co ma tra cuu |
| Tra cuu yeu cau lien he | Guest, Requester | Theo doi tien do xu ly | Co ma yeu cau/thong tin lien he | Nhap thong tin tra cuu | Hien thi trang thai new/processing/responded/completed |
| Xu ly yeu cau lien he | Manager, Admin | Tiep nhan va phan hoi nguoi dung | Yeu cau lien he ton tai | Chon yeu cau, cap nhat trang thai, nhap response, gan nguoi xu ly | Yeu cau duoc xu ly |

## 6. Phan ra nhom Doanh thu, voucher va thong ke

```plantuml
@startuml TVU_Sportify_UseCase_DoanhThu_ThongKe
left to right direction
skinparam packageStyle rectangle
skinparam actorStyle awesome
skinparam shadowing false

actor "Manager" as Manager
actor "Admin" as Admin
Admin --|> Manager

rectangle "Doanh thu, voucher va thong ke" {
  usecase "Xem dashboard" as UC_Dashboard
  usecase "Thong ke phieu dat" as UC_BookingStats
  usecase "Thong ke doanh thu" as UC_RevenueStats
  usecase "Xem top san/khung gio" as UC_TopStats
  usecase "Them doanh thu" as UC_AddRevenue
  usecase "Sua/Xoa doanh thu" as UC_UpdateRevenue
  usecase "Loc doanh thu" as UC_FilterRevenue
  usecase "Tao voucher" as UC_AddVoucher
  usecase "Cap nhat voucher" as UC_UpdateVoucher
  usecase "Kich hoat/Vo hieu voucher" as UC_ToggleVoucher
}

Manager --> UC_Dashboard
Manager --> UC_AddRevenue
Manager --> UC_UpdateRevenue
Manager --> UC_FilterRevenue
Manager --> UC_AddVoucher
Manager --> UC_UpdateVoucher
Manager --> UC_ToggleVoucher

UC_Dashboard ..> UC_BookingStats : <<include>>
UC_Dashboard ..> UC_RevenueStats : <<include>>
UC_Dashboard ..> UC_TopStats : <<include>>
@enduml
```

### Bang dac ta nhom Doanh thu, voucher va thong ke

| Use case | Tac nhan chinh | Muc tieu | Dieu kien tien quyet | Luong xu ly chinh | Ket qua |
|---|---|---|---|---|---|
| Xem dashboard | Manager, Admin | Nam tinh hinh van hanh | Da dang nhap noi bo | He thong tong hop booking, doanh thu, top san, top khung gio | Dashboard hien so lieu tong quan |
| Thong ke phieu dat | Manager, Admin | Theo doi trang thai booking | Co du lieu booking | Tong hop theo pending/approved/rejected/cancelled va xu huong 7 ngay | Bieu do/thong ke booking |
| Thong ke doanh thu | Manager, Admin | Danh gia nguon thu | Co du lieu thanh toan/doanh thu | Loc theo thang/khoang ngay/danh muc | So lieu doanh thu duoc hien thi |
| Them doanh thu | Manager, Admin | Ghi nhan khoan thu | Da dang nhap noi bo | Nhap category, amount, occurredAt, note | Ban ghi doanh thu duoc tao |
| Sua/Xoa doanh thu | Manager, Admin | Dieu chinh du lieu doanh thu | Ban ghi ton tai | Chon ban ghi, sua hoac xoa | Du lieu doanh thu duoc cap nhat |
| Tao voucher | Manager, Admin | Tao ma giam gia moi | Ma chua ton tai | Nhap code, percent, ngay hieu luc, gioi han | Voucher duoc tao |
| Cap nhat voucher | Manager, Admin | Dieu chinh thong tin khuyen mai | Voucher ton tai | Sua ty le giam, ngay, limit, ghi chu | Voucher duoc cap nhat |
| Kich hoat/Vo hieu voucher | Manager, Admin | Kiem soat kha nang su dung | Voucher ton tai | Doi status active/inactive/expired | Trang thai voucher thay doi |

## 7. Mau bang dac ta chi tiet cho tung use case

Co the dung mau sau khi can viet sau hon cho tung use case trong bao cao:

| Muc | Noi dung |
|---|---|
| Ten use case |  |
| Ma use case | UC-xx |
| Tac nhan chinh |  |
| Tac nhan phu |  |
| Muc tieu |  |
| Dieu kien tien quyet |  |
| Dieu kien ket thuc |  |
| Luong chinh | 1. ...<br>2. ...<br>3. ... |
| Luong thay the/ngoai le |  |
| Du lieu vao |  |
| Du lieu ra |  |
| Bang/lop du lieu lien quan |  |
| Ghi chu nghiep vu |  |

