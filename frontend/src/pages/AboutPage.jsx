import { Link } from "react-router-dom";
import PublicFooter from "../components/PublicFooter.jsx";
import { PublicHeader } from "./PublicCourtsPage.jsx";

const stats = [
    { value: "11+", label: "Sân thể thao được quản lý" },
    { value: "24/7", label: "Tra cứu lịch và gửi yêu cầu" },
    { value: "3", label: "Vai trò sử dụng rõ ràng" },
    { value: "100%", label: "Dữ liệu tập trung trong hệ thống" },
];

const values = [
    {
        title: "Minh bạch lịch sân",
        text: "Người dùng có thể xem trạng thái sân, chọn ngày giờ và theo dõi kết quả duyệt lịch rõ ràng.",
    },
    {
        title: "Quản lý vận hành gọn hơn",
        text: "Admin và staff quản lý sân, phiếu đặt, liên hệ, voucher, tin tức và báo cáo trong cùng một nơi.",
    },
    {
        title: "Phù hợp môi trường trường học",
        text: "Nội dung, quy trình và giao diện được thiết kế cho sinh viên, giảng viên và cán bộ nhà thi đấu.",
    },
];

const workflow = [
    "Chọn sân và khung giờ phù hợp.",
    "Gửi phiếu đặt sân với thông tin liên hệ.",
    "Staff hoặc admin duyệt lịch trên hệ thống.",
    "Người dùng theo dõi trạng thái trong mục Lịch sử.",
];

export default function AboutPage() {
    return (
        <div className="sportify-public about-page">
            <PublicHeader />

            <main className="about-main">
                <section className="about-hero">
                    <div className="about-hero-copy">
                        <span className="about-eyebrow">Về TVU Sportify</span>
                        <h1>Hệ thống quản lý hoạt động nhà thi đấu cho Đại học Trà Vinh</h1>
                        <p>
                            TVU Sportify hỗ trợ đặt sân, duyệt lịch, quản lý cơ sở vật chất và tổng hợp dữ liệu vận hành
                            nhà thi đấu trong một nền tảng trực quan, dễ dùng và đáng tin cậy.
                        </p>
                        <div className="about-actions">
                            <Link className="about-primary" to="/san">
                                Xem sân thể thao
                            </Link>
                            <Link className="about-secondary" to="/lien-he">
                                Liên hệ hỗ trợ
                            </Link>
                        </div>
                    </div>

                    <div className="about-visual" aria-label="Minh họa nhà thi đấu và sân thể thao">
                        <div className="about-court">
                            <span className="about-court-line center"></span>
                            <span className="about-court-circle"></span>
                            <span className="about-court-goal left"></span>
                            <span className="about-court-goal right"></span>
                        </div>
                        <div className="about-floating-card top">
                            <strong>Đặt sân</strong>
                            <span>Dễ theo dõi</span>
                        </div>
                        <div className="about-floating-card bottom">
                            <strong>Duyệt lịch</strong>
                            <span>Nhanh, rõ trạng thái</span>
                        </div>
                    </div>
                </section>

                <section className="about-stats" aria-label="Số liệu hệ thống">
                    {stats.map((item) => (
                        <article key={item.label} className="about-stat-card">
                            <strong>{item.value}</strong>
                            <span>{item.label}</span>
                        </article>
                    ))}
                </section>

                <section className="about-story">
                    <div className="about-story-media" aria-hidden="true">
                        <div className="about-arena">
                            <span></span>
                        </div>
                    </div>
                    <div className="about-story-copy">
                        <span className="about-eyebrow">Mục tiêu xây dựng</span>
                        <h2>Đưa hoạt động thể thao trong trường vào một quy trình rõ ràng hơn</h2>
                        <p>
                            Hệ thống được phát triển để giảm thao tác thủ công khi đăng ký sân, hỗ trợ ban quản lý nhà
                            thi đấu kiểm soát lịch sử dụng, lịch bảo trì, phản hồi liên hệ và dữ liệu doanh thu.
                        </p>
                        <p>
                            Với người dùng, mục tiêu là thao tác đơn giản: xem sân, chọn thời gian, gửi yêu cầu và theo
                            dõi trạng thái xử lý ngay trên tài khoản của mình.
                        </p>
                    </div>
                </section>

                <section className="about-values">
                    <div className="about-section-heading">
                        <span className="about-eyebrow">Giá trị cốt lõi</span>
                        <h2>Đơn giản cho người dùng, đủ dữ liệu cho quản lý</h2>
                    </div>
                    <div className="about-value-grid">
                        {values.map((item, index) => (
                            <article className="about-value-card" key={item.title}>
                                <span>{String(index + 1).padStart(2, "0")}</span>
                                <h3>{item.title}</h3>
                                <p>{item.text}</p>
                            </article>
                        ))}
                    </div>
                </section>

                <section className="about-workflow">
                    <div className="about-section-heading">
                        <span className="about-eyebrow">Quy trình sử dụng</span>
                        <h2>Từ chọn sân đến theo dõi lịch chỉ trong vài bước</h2>
                    </div>
                    <div className="about-step-list">
                        {workflow.map((item, index) => (
                            <article className="about-step" key={item}>
                                <strong>{index + 1}</strong>
                                <p>{item}</p>
                            </article>
                        ))}
                    </div>
                </section>

                <section className="about-cta">
                    <div>
                        <span className="about-eyebrow">Sẵn sàng sử dụng</span>
                        <h2>Tra cứu sân và gửi phiếu đặt lịch khi bạn cần.</h2>
                    </div>
                    <Link className="about-primary" to="/san">
                        Bắt đầu đặt sân
                    </Link>
                </section>
            </main>

            <PublicFooter />
        </div>
    );
}
