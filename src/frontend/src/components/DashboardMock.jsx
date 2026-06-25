const highlights = [
    { label: "Đã duyệt", value: "128" },
    { label: "Chờ duyệt", value: "14" },
    { label: "Doanh thu", value: "12,4 triệu" },
];

export default function DashboardMock() {
    return (
        <section className="dashboard" id="insights">
            <div className="dashboard-left">
                <h2>Thông tin vận hành luôn sẵn sàng</h2>
                <p>
                    Bảng điều khiển giúp nhân sự theo dõi mức sử dụng, phê duyệt và hiệu quả
                    theo tháng.
                </p>
                <div className="highlight-row">
                    {highlights.map((item) => (
                        <div key={item.label} className="highlight">
                            <span>{item.label}</span>
                            <strong>{item.value}</strong>
                        </div>
                    ))}
                </div>
            </div>
            <div className="dashboard-right">
                <div className="panel">
                    <div className="panel-title">
                        <span>Mức sử dụng</span>
                        <span className="muted">Tuần này</span>
                    </div>
                    <div className="bars">
                        <div className="bar" style={{ height: "70%" }}></div>
                        <div className="bar" style={{ height: "52%" }}></div>
                        <div className="bar" style={{ height: "85%" }}></div>
                        <div className="bar" style={{ height: "63%" }}></div>
                        <div className="bar" style={{ height: "78%" }}></div>
                    </div>
                </div>
                <div className="panel panel-accent">
                    <div className="panel-title">
                        <span>Bảo trì sắp tới</span>
                        <span className="muted">5 ngày tới</span>
                    </div>
                    <ul>
                        <li>Kiểm tra mặt sàn - Sân A</li>
                        <li>Kiểm tra chiếu sáng - Nhà tập 2</li>
                        <li>Kiểm tra âm thanh - Nhà thi đấu chính</li>
                    </ul>
                </div>
            </div>
        </section>
    );
}
