import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiClient } from "../api/client.js";
import PublicFooter from "../components/PublicFooter.jsx";
import { PublicHeader } from "./PublicCourtsPage.jsx";

const currency = new Intl.NumberFormat("vi-VN");

const imageLabels = {
    "volleyball-indoor": "BC",
    "volleyball-outdoor": "BC",
    badminton: "CL",
    pickleball: "PB",
    basketball: "BR",
    "football-5": "5",
    "football-7": "7",
};

function formatMoney(value) {
    return `${currency.format(value || 0)} VND`;
}

function formatFacilityAddress(facility) {
    return facility.address || `${facility.zone} - Nhà thi đấu TVU, 126 Nguyễn Thiện Thành, TP. Trà Vinh`;
}

function PublicCourtImage({ facility }) {
    if (facility.imageUrl?.startsWith("data:image/")) {
        return <img className="public-court-image uploaded" src={facility.imageUrl} alt={facility.name} />;
    }

    const key = facility.imageUrl || "court";
    return (
        <div className={`public-court-image ${key}`}>
            <span>{imageLabels[key] || "Sân"}</span>
        </div>
    );
}

export default function PublicHome() {
    const [facilities, setFacilities] = useState([]);

    useEffect(() => {
        apiClient
            .getPublicFacilities()
            .then(setFacilities)
            .catch(() => setFacilities([]));
    }, []);

    const featuredFacilities = facilities.slice(0, 6);

    return (
        <div className="sportify-public">
            <PublicHeader />

            <main className="sportify-main">
                <section className="sportify-banner">
                    <div className="banner-copy">
                        <span>TVU Sportify</span>
                        <h1>Nền tảng đặt sân và quản lý nhà thi đấu cho Đại học Trà Vinh</h1>
                        <p>
                            Theo dõi sân đang hoạt động, gửi phiếu đặt lịch, kiểm soát bảo trì và tổng hợp doanh thu
                            trong một hệ thống thống nhất.
                        </p>
                        <div className="banner-actions">
                            <Link className="banner-primary" to="/san">
                                Xem sân
                            </Link>
                        </div>
                    </div>

                    <div className="banner-board" aria-hidden="true">
                        <div className="field-line"></div>
                        <div className="field-circle"></div>
                        <div className="field-goal left"></div>
                        <div className="field-goal right"></div>
                        <div className="banner-stat one">
                            <strong>{facilities.length || 7}</strong>
                            <span>Sân thể thao</span>
                        </div>
                        <div className="banner-stat two">
                            <strong>24/7</strong>
                            <span>Tra cứu lịch</span>
                        </div>
                    </div>
                </section>

                <section className="sportify-intro">
                    <p>Hệ thống quản lý và đặt sân thể thao TVU</p>
                    <h1>Chọn sân, xem giá, theo dõi trạng thái và gửi yêu cầu đặt lịch nhanh chóng.</h1>
                </section>

                <section className="court-grid" id="courts">
                    {(featuredFacilities.length ? featuredFacilities : facilities).map((facility) => (
                        <Link className="court-card" key={facility._id} to={`/san/${facility._id}`}>
                            <PublicCourtImage facility={facility} />
                            <div className="court-info">
                                <h2>{facility.name}</h2>
                                <p>
                                    <strong>Giá tiền:</strong> {formatMoney(facility.pricePerHour)}
                                </p>
                                <p>
                                    <strong>Địa chỉ:</strong> {formatFacilityAddress(facility)}
                                </p>
                                <p>
                                    <strong>Loại sân:</strong> {facility.type}
                                </p>
                                <p>
                                    <strong>Sức chứa:</strong> {facility.capacity || "Đang cập nhật"} người
                                </p>
                                <span className="court-card-action">Chọn sân</span>
                            </div>
                        </Link>
                    ))}
                </section>
            </main>

            <PublicFooter />
        </div>
    );
}
