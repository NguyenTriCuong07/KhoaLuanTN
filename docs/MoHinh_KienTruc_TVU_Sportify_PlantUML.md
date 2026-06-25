# MO HINH KIEN TRUC HE THONG TVU SPORTIFY - PLANTUML

Tai lieu nay gom ma PlantUML de ve:

- Mo hinh kien truc tong the he thong.
- Mo hinh kien truc Backend.
- Mo hinh kien truc Frontend.
- Mo hinh quy trinh dat san.

## 1. Mo hinh kien truc tong the he thong

```plantuml
@startuml TVU_Sportify_KienTruc_TongThe
left to right direction
skinparam shadowing false
skinparam packageStyle rectangle
skinparam componentStyle rectangle
skinparam defaultFontName Arial
skinparam rectangle {
  BackgroundColor #FFFDE7
  BorderColor #B8B15A
}
skinparam component {
  BackgroundColor #EFE7FF
  BorderColor #8B7BC8
}
skinparam database {
  BackgroundColor #EFE7FF
  BorderColor #8B7BC8
}
skinparam cloud {
  BackgroundColor #E8F5E9
  BorderColor #6BAA75
}

rectangle "Nguoi dung tren trinh duyet" as Browser {
  component "Web Browser" as WebBrowser
}

rectangle "Tang Giao Dien (Frontend Client)" as FE {
  component "ReactJS SPA\n(Vite)" as React
  component "React Router\n(Route Management)" as Router
  component "Auth State\n(JWT Token)" as AuthState
  component "Public Pages\nHome, Facilities, News, Contact" as PublicPages
  component "Admin Pages\nDashboard, Management" as AdminPages
}

rectangle "Tang Nghiep Vu (Backend Service)" as BE {
  component "NestJS REST API" as API
  component "Auth Module\nJWT + RBAC" as Auth
  component "Booking Module" as Booking
  component "Facility Module" as Facility
  component "Maintenance Module" as Maintenance
  component "Payment Module\nSePay Webhook" as Payment
  component "News Module" as News
  component "Contact Module" as Contact
  component "Revenue/Voucher Module" as RevenueVoucher
}

rectangle "Tang Co So Du Lieu (Database)" as DBLayer {
  database "MongoDB Database" as MongoDB
  component "Mongoose Schemas" as Mongoose
}

cloud "Dich vu ben ngoai" as External {
  component "SePay\nBank Transfer Webhook" as SePay
}

WebBrowser --> React : Truy cap va thao tac tren website

React --> Router
Router --> PublicPages
Router --> AdminPages
React --> AuthState

React --> API : REST API / JSON
API --> Auth : Xac thuc va phan quyen
API --> Facility : Quan ly / tra cuu san
API --> Booking : Dat san / duyet phieu
API --> Maintenance : Lich bao tri
API --> Payment : Thanh toan
API --> News : Tin tuc
API --> Contact : Lien he
API --> RevenueVoucher : Doanh thu / voucher

Auth --> Mongoose
Facility --> Mongoose
Booking --> Mongoose
Maintenance --> Mongoose
Payment --> Mongoose
News --> Mongoose
Contact --> Mongoose
RevenueVoucher --> Mongoose
Mongoose --> MongoDB : CRUD du lieu

SePay --> Payment : Webhook giao dich
Payment --> SePay : Doi chieu giao dich

note bottom of API
  Backend cung cap API cong khai va API noi bo.
  API noi bo duoc bao ve bang JWT va RBAC.
end note

note bottom of Booking
  Tao phieu dat san, kiem tra trung lich,
  kiem tra lich bao tri va cap nhat trang thai.
end note
@enduml
```

## 4. Mo hinh quy trinh dat san

Quy trinh dat san la nghiep vu trung tam cua he thong TVU Sportify. Truoc khi tao phieu dat san, he thong khong chi ghi nhan thong tin san va khung gio nguoi dung chon, ma con thuc hien nhieu buoc kiem tra bat buoc de dam bao du lieu hop le. Cac dieu kien quan trong gom: san phai ton tai va dang hoat dong, thoi gian bat dau va ket thuc phai hop le, khung gio khong nam trong qua khu, khong trung voi cac phieu dat san dang `pending` hoac `approved`, dong thoi khong trung voi lich bao tri co trang thai `scheduled` hoac `in_progress`.

Neu tat ca dieu kien hop le, he thong tao phieu dat san voi trang thai ban dau la `pending`. Truong hop nguoi dung chon thanh toan chuyen khoan, he thong sinh ma thanh toan dang `TVUxxxxxxxx` de nguoi dung su dung khi chuyen khoan. Sau do, phieu cho can bo quan ly xem xet va thuc hien duyet hoac tu choi. Khi phieu duoc duyet va qua trinh su dung san hoan tat, he thong co the ghi nhan doanh thu phat sinh.

```plantuml
@startuml TVU_Sportify_QuyTrinh_DatSan
top to bottom direction
skinparam shadowing false
skinparam defaultFontName Arial
skinparam activity {
  BackgroundColor #EAF7EA
  BorderColor #2E9B4F
  FontColor #111111
}
skinparam diamond {
  BackgroundColor #FFF4CC
  BorderColor #C78A00
}
skinparam note {
  BackgroundColor #FFFDE7
  BorderColor #B8B15A
}

start

:Nguoi dung chon san,\nngay va khung gio;
:Nhap thong tin dat san\nho ten, so dien thoai,\nmuc dich su dung;

if (San ton tai va dang active?) then (Co)
else (Khong)
  :Thong bao san khong kha dung;
  stop
endif

if (Thoi gian hop le?) then (Co)
else (Khong)
  :Thong bao thoi gian khong hop le;
  stop
endif

if (Khung gio nam trong qua khu?) then (Co)
  :Tu choi tao phieu;
  :Thong bao khong duoc dat san trong qua khu;
  stop
else (Khong)
endif

:Kiem tra xung dot voi\nbooking pending/approved;

if (Trung lich dat san?) then (Co)
  :Thong bao khung gio da co nguoi dat;
  stop
else (Khong)
endif

:Kiem tra xung dot voi\nlich bao tri scheduled/in_progress;

if (Trung lich bao tri?) then (Co)
  :Thong bao san dang bao tri\ntrong khung gio nay;
  stop
else (Khong)
endif

if (Co nhap voucher?) then (Co)
  :Kiem tra voucher\ntrang thai, thoi han, luot dung;
  if (Voucher hop le?) then (Co)
    :Ap dung giam gia;
  else (Khong)
    :Thong bao voucher khong hop le;
    stop
  endif
else (Khong)
endif

:Tinh so tien dat san\nva so tien can thanh toan/dat coc;

if (Phuong thuc chuyen khoan?) then (Co)
  :Sinh ma thanh toan\nTVUxxxxxxxx;
  :Gan ma thanh toan vao phieu;
else (Khong)
  :Ghi nhan phuong thuc thanh toan khac;
endif

:Tao phieu dat san\ntrang thai pending;
:Tra ket qua tao phieu\ncho nguoi dung;

:Can bo quan ly xem chi tiet phieu;

if (Can bo duyet phieu?) then (Duyet)
  :Cap nhat trang thai approved;
  :Xac nhan lich su dung san;
else (Tu choi)
  :Cap nhat trang thai rejected;
  :Luu ly do tu choi;
  stop
endif

if (Thanh toan da hoan tat?) then (Co)
  :Cap nhat paymentStatus = paid;
else (Chua)
  :Cho doi thanh toan\nhoac doi chieu SePay;
endif

:Su dung san theo lich da duyet;
:Ghi nhan/cap nhat doanh thu;

stop

note right
  Buoc kiem tra trung lich gom:
  - Booking co trang thai pending/approved.
  - Maintenance co trang thai scheduled/in_progress.
end note
@enduml
```

## 5. Mo hinh quy trinh dat san dang swimlane

```plantuml
@startuml TVU_Sportify_QuyTrinh_DatSan_Swimlane
top to bottom direction
skinparam shadowing false
skinparam defaultFontName Arial
skinparam activity {
  BackgroundColor #EAF7EA
  BorderColor #2E9B4F
}
skinparam partition {
  BackgroundColor #FFFDE7
  BorderColor #B8B15A
}

start

partition "Nguoi dung" {
  :Chon san, ngay, gio;
  :Nhap thong tin lien he\nva muc dich su dung;
  :Gui yeu cau dat san;
}

partition "Frontend ReactJS" {
  :Kiem tra du lieu co ban;
  :Gui request tao booking\nden Backend API;
}

partition "Backend NestJS" {
  :Kiem tra san ton tai\nva dang active;
  :Kiem tra thoi gian hop le\nva khong nam trong qua khu;
  :Kiem tra booking\npending/approved;
  :Kiem tra maintenance\nscheduled/in_progress;

  if (Du lieu hop le?) then (Co)
    :Kiem tra voucher neu co;
    :Tinh tien dat san;
    if (Thanh toan chuyen khoan?) then (Co)
      :Sinh ma thanh toan\nTVUxxxxxxxx;
    else (Khong)
    endif
    :Tao phieu booking\nstatus = pending;
  else (Khong)
    :Tra ve loi va ly do tu choi;
    stop
  endif
}

partition "MongoDB" {
  :Luu thong tin phieu dat san;
}

partition "Frontend ReactJS" {
  :Hien thi ket qua tao phieu\nva thong tin thanh toan;
}

partition "Manager/Admin" {
  :Xem danh sach phieu pending;
  :Kiem tra chi tiet phieu;
  if (Phe duyet?) then (Duyet)
    :Duyet phieu;
  else (Tu choi)
    :Nhap ly do tu choi;
  endif
}

partition "Backend NestJS" {
  if (Ket qua xu ly) then (Approved)
    :Cap nhat status = approved;
  else (Rejected)
    :Cap nhat status = rejected;
  endif
}

partition "SePay" {
  :Gui webhook khi co giao dich;
}

partition "Backend NestJS" {
  :Doi chieu ma thanh toan\nva so tien;
  :Cap nhat paymentStatus = paid\nneu giao dich hop le;
}

partition "MongoDB" {
  :Cap nhat booking\nva ghi nhan doanh thu neu co;
}

stop
@enduml
```

## 2. Mo hinh kien truc Backend

```plantuml
@startuml TVU_Sportify_KienTruc_Backend
top to bottom direction
skinparam shadowing false
skinparam packageStyle rectangle
skinparam componentStyle rectangle
skinparam defaultFontName Arial
skinparam rectangle {
  BackgroundColor #FFFDE7
  BorderColor #B8B15A
}
skinparam component {
  BackgroundColor #EFE7FF
  BorderColor #8B7BC8
}
skinparam database {
  BackgroundColor #EFE7FF
  BorderColor #8B7BC8
}

rectangle "Backend Service - NestJS" as Backend {
  rectangle "API Layer" as ApiLayer {
    component "REST Controllers" as Controllers
    component "DTO Validation" as DTO
  }

  rectangle "Security Layer" as SecurityLayer {
    component "JWT Auth Guard" as JwtGuard
    component "Roles Guard" as RolesGuard
    component "RBAC\nadmin / manager / requester" as RBAC
  }

  rectangle "Service Layer" as ServiceLayer {
    component "AuthService" as AuthService
    component "UsersService" as UsersService
    component "FacilitiesService" as FacilitiesService
    component "BookingsService" as BookingsService
    component "MaintenanceService" as MaintenanceService
    component "PaymentService" as PaymentService
    component "VouchersService" as VouchersService
    component "RevenueService" as RevenueService
    component "NewsService" as NewsService
    component "ContactService" as ContactService
  }

  rectangle "Business Rules" as BusinessRules {
    component "Kiem tra lich trong" as Availability
    component "Kiem tra trung booking" as BookingConflict
    component "Kiem tra trung bao tri" as MaintenanceConflict
    component "Tinh tien dat san" as Pricing
    component "Sinh ma thanh toan\nTVUxxxxxxxx" as PaymentCode
    component "Xu ly webhook SePay" as Webhook
  }

  rectangle "Data Access Layer" as DataLayer {
    component "Mongoose Models" as Models
    component "MongoDB Schemas" as Schemas
  }
}

database "MongoDB" as MongoDB {
  component "users" as Users
  component "facilities" as Facilities
  component "bookings" as Bookings
  component "maintenance" as Maintenance
  component "vouchers" as Vouchers
  component "revenue" as Revenue
  component "news_categories" as NewsCategories
  component "news" as News
  component "contact_requests" as ContactRequests
}

cloud "SePay" as SePay
component "Frontend ReactJS" as Frontend

Frontend --> Controllers : HTTP REST API / JSON
Controllers --> DTO : Validate request body/query
Controllers --> JwtGuard : Protected routes
JwtGuard --> RolesGuard
RolesGuard --> RBAC

Controllers --> AuthService
Controllers --> UsersService
Controllers --> FacilitiesService
Controllers --> BookingsService
Controllers --> MaintenanceService
Controllers --> PaymentService
Controllers --> VouchersService
Controllers --> RevenueService
Controllers --> NewsService
Controllers --> ContactService

BookingsService --> Availability
Availability --> BookingConflict
Availability --> MaintenanceConflict
BookingsService --> Pricing
BookingsService --> PaymentCode
PaymentService --> Webhook
SePay --> Webhook : Payment webhook

AuthService --> Models
UsersService --> Models
FacilitiesService --> Models
BookingsService --> Models
MaintenanceService --> Models
PaymentService --> Models
VouchersService --> Models
RevenueService --> Models
NewsService --> Models
ContactService --> Models
Models --> Schemas
Schemas --> MongoDB : Mongoose ORM

MongoDB --> Users
MongoDB --> Facilities
MongoDB --> Bookings
MongoDB --> Maintenance
MongoDB --> Vouchers
MongoDB --> Revenue
MongoDB --> NewsCategories
MongoDB --> News
MongoDB --> ContactRequests

note right of SecurityLayer
  Cac API noi bo yeu cau JWT.
  Quyen truy cap duoc kiem tra theo vai tro.
end note

note right of BusinessRules
  Cac quy tac nghiep vu dat san duoc dat o Service Layer
  de tranh trung lich va dam bao tinh nhat quan du lieu.
end note
@enduml
```

## 3. Mo hinh kien truc Frontend

```plantuml
@startuml TVU_Sportify_KienTruc_Frontend
left to right direction
skinparam shadowing false
skinparam packageStyle rectangle
skinparam componentStyle rectangle
skinparam defaultFontName Arial
skinparam rectangle {
  BackgroundColor #FFFDE7
  BorderColor #B8B15A
}
skinparam component {
  BackgroundColor #EFE7FF
  BorderColor #8B7BC8
}

rectangle "Nguoi dung tren trinh duyet" as Browser {
  component "Web Browser" as WebBrowser
}

rectangle "Frontend Client - ReactJS SPA" as Frontend {
  rectangle "Routing Layer" as Routing {
    component "React Router" as ReactRouter
    component "Public Routes" as PublicRoutes
    component "Private Routes" as PrivateRoutes
    component "Role Routes" as RoleRoutes
  }

  rectangle "Page Layer" as Pages {
    component "HomePage" as HomePage
    component "FacilitiesPage" as FacilitiesPage
    component "FacilityDetailPage" as FacilityDetailPage
    component "BookingPage" as BookingPage
    component "TimelinePage" as TimelinePage
    component "NewsPage" as NewsPage
    component "NewsDetailPage" as NewsDetailPage
    component "ContactPage" as ContactPage
    component "Login/Register" as AuthPages
    component "Admin Dashboard" as Dashboard
    component "Management Pages" as ManagementPages
  }

  rectangle "Component Layer" as Components {
    component "Layout/Header/Footer" as Layout
    component "Facility Card/List" as FacilityComponents
    component "Booking Form" as BookingForm
    component "Timeline Calendar" as Timeline
    component "Data Table" as DataTable
    component "Modal/Form Controls" as ModalForm
  }

  rectangle "State Layer" as StateLayer {
    component "Auth State" as AuthState
    component "User Role State" as RoleState
    component "Local UI State" as UIState
    component "News Fallback Store" as NewsFallback
  }

  rectangle "API Layer" as ApiLayer {
    component "API Client" as ApiClient
    component "Auth API" as AuthApi
    component "Facility API" as FacilityApi
    component "Booking API" as BookingApi
    component "Payment API" as PaymentApi
    component "News API" as NewsApi
    component "Contact API" as ContactApi
    component "Admin APIs" as AdminApi
  }
}

component "Backend NestJS REST API" as Backend

WebBrowser --> ReactRouter : Truy cap ung dung web

ReactRouter --> PublicRoutes
ReactRouter --> PrivateRoutes
ReactRouter --> RoleRoutes

PublicRoutes --> HomePage
PublicRoutes --> FacilitiesPage
PublicRoutes --> FacilityDetailPage
PublicRoutes --> TimelinePage
PublicRoutes --> NewsPage
PublicRoutes --> NewsDetailPage
PublicRoutes --> ContactPage
PublicRoutes --> AuthPages

PrivateRoutes --> BookingPage
PrivateRoutes --> ContactPage
RoleRoutes --> Dashboard
RoleRoutes --> ManagementPages

HomePage --> Layout
FacilitiesPage --> FacilityComponents
FacilityDetailPage --> BookingForm
TimelinePage --> Timeline
ManagementPages --> DataTable
ManagementPages --> ModalForm

AuthPages --> AuthState
AuthState --> RoleState
Pages --> UIState
NewsPage --> NewsFallback : Fallback khi API khong kha dung

Pages --> ApiClient
Components --> ApiClient
ApiClient --> AuthApi
ApiClient --> FacilityApi
ApiClient --> BookingApi
ApiClient --> PaymentApi
ApiClient --> NewsApi
ApiClient --> ContactApi
ApiClient --> AdminApi

AuthApi --> Backend : /api/auth
FacilityApi --> Backend : /api/public/facilities\n/api/facilities
BookingApi --> Backend : /api/public/bookings\n/api/bookings
PaymentApi --> Backend : /api/public/payments
NewsApi --> Backend : /api/public/news\n/api/news
ContactApi --> Backend : /api/public/contact\n/api/contact
AdminApi --> Backend : Protected admin/manager APIs

note bottom of ApiClient
  API Client gan JWT vao request can xac thuc
  va xu ly loi tra ve tu Backend.
end note

note bottom of RoleRoutes
  Role Routes gioi han trang quan tri
  theo vai tro Manager va Admin.
end note
@enduml
```
