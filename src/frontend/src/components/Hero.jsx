export default function Hero() {
    return (
        <section className="hero" id="workflow">
            <div className="hero-text">
                <p className="eyebrow">Lập lịch thông minh cho nhà thi đấu</p>
                <h1>Lập kế hoạch, phê duyệt và theo dõi mọi lịch đặt trong một quy trình.</h1>
                <p className="lead">
                    Hệ thống hợp nhất giúp đơn vị vận hành duyệt yêu cầu, tránh trùng lịch,
                    đồng bộ doanh thu và bảo trì.
                </p>
                <div className="hero-actions">
                    <button className="pill">Bắt đầu dùng thử</button>
                    <button className="ghost">Xem quy trình</button>
                </div>
                <div className="hero-metrics">
                    <div>
                        <h3>2.1s</h3>
                        <span>Tra cứu trung bình</span>
                    </div>
                    <div>
                        <h3>98%</h3>
                        <span>Phát hiện trùng lịch</span>
                    </div>
                    <div>
                        <h3>12</h3>
                        <span>Phân hệ hỗ trợ</span>
                    </div>
                </div>
            </div>
            <div className="hero-card">
                <div className="card-top">
                    <span className="tag">Duyệt trực tiếp</span>
                    <span className="chip">Hôm nay</span>
                </div>
                <div className="card-body">
                    <h4>Nhà thi đấu chính</h4>
                    <p>5 yêu cầu đặt lịch đang chờ duyệt</p>
                    <div className="card-row">
                        <div>
                            <span className="muted">Giờ cao điểm</span>
                            <strong>16:00 - 20:00</strong>
                        </div>
                        <div>
                            <span className="muted">Bảo trì</span>
                            <strong>2 lịch</strong>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
