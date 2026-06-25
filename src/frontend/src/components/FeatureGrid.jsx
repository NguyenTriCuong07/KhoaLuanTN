const features = [
    {
        title: "Tiếp nhận yêu cầu",
        detail: "Thu thập yêu cầu từ đơn vị, tự kiểm tra trùng lịch và đưa vào hàng chờ duyệt.",
    },
    {
        title: "Phê duyệt theo vai trò",
        detail: "Quyết định theo phân quyền rõ ràng, có lịch sử xử lý minh bạch.",
    },
    {
        title: "Quản lý thiết bị",
        detail: "Khung bảo trì tự khóa lịch để tránh chồng chéo khi vận hành.",
    },
    {
        title: "Doanh thu và chi phí",
        detail: "Theo dõi phí, dịch vụ và chi phí vận hành theo từng kỳ.",
    },
];

export default function FeatureGrid() {
    return (
        <section className="feature" id="modules">
            <div className="feature-head">
                <h2>Các phân hệ chính</h2>
                <p>Đầy đủ công cụ vận hành nhà thi đấu, từ đặt lịch đến tài chính.</p>
            </div>
            <div className="grid">
                {features.map((item) => (
                    <article key={item.title} className="grid-card">
                        <div className="grid-icon" />
                        <h3>{item.title}</h3>
                        <p>{item.detail}</p>
                    </article>
                ))}
            </div>
        </section>
    );
}
