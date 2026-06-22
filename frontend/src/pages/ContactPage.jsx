import { useEffect, useMemo, useState } from "react";
import { apiClient } from "../api/client.js";
import PublicFooter from "../components/PublicFooter.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { PublicHeader } from "./PublicCourtsPage.jsx";

const requestTypes = [
    "Đặt sân",
    "Hủy lịch đặt",
    "Phản ánh thiết bị",
    "Báo sự cố cơ sở vật chất",
    "Hỗ trợ thanh toán",
    "Góp ý dịch vụ",
    "Khác",
];

const contactSubjects = [
    "Hỗ trợ đặt sân",
    "Hủy hoặc đổi lịch đặt sân",
    "Báo hỏng thiết bị",
    "Báo sự cố cơ sở vật chất",
    "Hỗ trợ thanh toán",
    "Góp ý chất lượng dịch vụ",
    "Liên hệ Ban quản lý",
];

const statusLabels = {
    new: "Mới tiếp nhận",
    processing: "Đang xử lý",
    responded: "Đã phản hồi",
    completed: "Hoàn thành",
};

const contactCards = [
    {
        icon: "map",
        title: "Địa chỉ nhà thi đấu",
        value: "126 Nguyễn Thiện Thành, P. Hòa Thuận, Vĩnh Long",
    },
    {
        icon: "phone",
        title: "Số điện thoại",
        value: "0294 3855 246",
    },
    {
        icon: "mail",
        title: "Email hỗ trợ",
        value: "daihoctravinh_ad@tvu.edu.vn",
    },
    {
        icon: "clock",
        title: "Thời gian làm việc",
        value: "Thứ 2 - Thứ 7, 07:00 - 21:00",
    },
];

const faqItems = [
    {
        question: "Làm thế nào để đặt sân?",
        answer: "Vào trang Sân, chọn sân phù hợp, chọn ngày giờ còn trống và gửi phiếu đặt sân.",
    },
    {
        question: "Thời gian xét duyệt bao lâu?",
        answer: "Phiếu đặt sân thường được Ban quản lý kiểm tra và phản hồi trong ngày làm việc.",
    },
    {
        question: "Cách thanh toán phí sử dụng sân?",
        answer: "Người dùng có thể chọn thanh toán trực tiếp hoặc hình thức thanh toán được nhà trường hỗ trợ.",
    },
    {
        question: "Cách báo hỏng thiết bị?",
        answer: "Chọn loại yêu cầu Phản ánh thiết bị hoặc Báo sự cố cơ sở vật chất và đính kèm hình ảnh nếu có.",
    },
    {
        question: "Chính sách hủy lịch đặt?",
        answer: "Lịch đã duyệt cần gửi yêu cầu hủy để Ban quản lý xác nhận theo quy định sử dụng sân.",
    },
];

const initialForm = {
    fullName: "",
    email: "",
    phone: "",
    subject: contactSubjects[0],
    requestType: requestTypes[0],
    detail: "",
    acceptedTerms: false,
};

function formatDate(value) {
    if (!value) {
        return "";
    }

    return new Intl.DateTimeFormat("vi-VN", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    }).format(new Date(value));
}

function readFileAsDataUrl(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () =>
            resolve({
                name: file.name,
                type: file.type,
                size: file.size,
                dataUrl: reader.result,
            });
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}

function SupportIcon({ type }) {
    const commonProps = {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": "true",
    };

    if (type === "phone") {
        return (
            <svg {...commonProps}>
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.77.62 2.61a2 2 0 0 1-.45 2.11L8.09 9.63a16 16 0 0 0 6.28 6.28l1.19-1.19a2 2 0 0 1 2.11-.45c.84.29 1.71.5 2.61.62A2 2 0 0 1 22 16.92Z" />
            </svg>
        );
    }

    if (type === "mail") {
        return (
            <svg {...commonProps}>
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a2 2 0 0 1-2.06 0L2 7" />
            </svg>
        );
    }

    if (type === "clock") {
        return (
            <svg {...commonProps}>
                <circle cx="12" cy="12" r="10" />
                <path d="M12 6v6l4 2" />
            </svg>
        );
    }

    return (
        <svg {...commonProps}>
            <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 0 1 16 0Z" />
            <circle cx="12" cy="10" r="3" />
        </svg>
    );
}

export default function ContactPage() {
    const { user } = useAuth();
    const [form, setForm] = useState(initialForm);
    const [attachments, setAttachments] = useState([]);
    const [formMessage, setFormMessage] = useState(null);
    const [submitting, setSubmitting] = useState(false);
    const [lookup, setLookup] = useState({ requestCode: "", email: "" });
    const [lookupMessage, setLookupMessage] = useState("");
    const [lookupResults, setLookupResults] = useState([]);

    const canSubmit = useMemo(() => {
        return form.fullName && form.email && form.phone && form.subject && form.detail && form.acceptedTerms;
    }, [form]);

    useEffect(() => {
        if (!user?.username) return;
        setForm((prev) => (prev.fullName ? prev : { ...prev, fullName: user.username }));
    }, [user]);

    const updateForm = (field, value) => {
        setForm((prev) => ({ ...prev, [field]: value }));
    };

    const handleFiles = async (event) => {
        const files = Array.from(event.target.files || []);
        const oversizedFile = files.find((file) => file.size > 1.5 * 1024 * 1024);
        if (oversizedFile) {
            setFormMessage({ type: "error", text: "Mỗi tệp đính kèm chỉ nên dưới 1.5MB." });
            return;
        }

        const encodedFiles = await Promise.all(files.slice(0, 3).map(readFileAsDataUrl));
        setAttachments(encodedFiles);
        setFormMessage(null);
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        if (!canSubmit) {
            setFormMessage({
                type: "error",
                text: "Vui lòng nhập đầy đủ thông tin bắt buộc và xác nhận trước khi gửi.",
            });
            return;
        }

        setSubmitting(true);
        setFormMessage(null);
        try {
            const result = await apiClient.createContactRequest({
                ...form,
                attachments,
                createdBy: user?.id,
                createdByUsername: user?.username,
            });
            setForm({ ...initialForm, fullName: user?.username || "" });
            setAttachments([]);
            setFormMessage({
                type: "success",
                text: `Đã gửi yêu cầu thành công. Mã yêu cầu của bạn là ${result.requestCode}.`,
            });
        } catch (error) {
            setFormMessage({ type: "error", text: error.message });
        } finally {
            setSubmitting(false);
        }
    };

    const handleLookup = async (event) => {
        event.preventDefault();
        if (!lookup.requestCode && !lookup.email) {
            setLookupMessage("Vui lòng nhập mã yêu cầu hoặc email đăng ký.");
            return;
        }

        setLookupMessage("");
        try {
            const results = await apiClient.lookupContactRequests(lookup);
            setLookupResults(results);
            if (!results.length) {
                setLookupMessage("Chưa tìm thấy yêu cầu phù hợp.");
            }
        } catch (error) {
            setLookupResults([]);
            setLookupMessage(error.message);
        }
    };

    return (
        <div className="sportify-public contact-public-page">
            <PublicHeader />

            <main className="support-page">
                <section className="support-hero">
                    <div className="support-hero-copy">
                        <span>TVU Sportify Support</span>
                        <h1>Liên hệ với Ban quản lý Nhà thi đấu</h1>
                        <p>
                            Chúng tôi luôn sẵn sàng hỗ trợ các vấn đề liên quan đến đặt sân, sử dụng cơ sở vật chất
                            và các dịch vụ của nhà thi đấu.
                        </p>
                    </div>
                    <div className="support-hero-visual" aria-hidden="true">
                        <div className="support-court-lines" />
                        <strong>24/7</strong>
                        <span>Tiếp nhận yêu cầu</span>
                    </div>
                </section>

                <section className="support-card-grid">
                    {contactCards.map((card) => (
                        <article className="support-info-card" key={card.title}>
                            <span className="support-card-icon">
                                <SupportIcon type={card.icon} />
                            </span>
                            <div>
                                <h2>{card.title}</h2>
                                <p>{card.value}</p>
                            </div>
                        </article>
                    ))}
                </section>

                <section className="support-workspace">
                    <form className="support-form-card" onSubmit={handleSubmit}>
                        <div className="support-section-heading">
                            <span>Gửi yêu cầu</span>
                            <h2>Thông tin liên hệ</h2>
                        </div>

                        <div className="support-form-grid">
                            <label>
                                Họ và tên
                                <input value={form.fullName} onChange={(event) => updateForm("fullName", event.target.value)} required />
                            </label>
                            <label>
                                Email
                                <input type="email" value={form.email} onChange={(event) => updateForm("email", event.target.value)} required />
                            </label>
                            <label>
                                Số điện thoại
                                <input value={form.phone} onChange={(event) => updateForm("phone", event.target.value)} required />
                            </label>
                            <label>
                                Loại yêu cầu
                                <select value={form.requestType} onChange={(event) => updateForm("requestType", event.target.value)}>
                                    {requestTypes.map((type) => (
                                        <option key={type} value={type}>
                                            {type}
                                        </option>
                                    ))}
                                </select>
                            </label>
                        </div>

                        <label>
                            Chủ đề liên hệ
                            <select value={form.subject} onChange={(event) => updateForm("subject", event.target.value)} required>
                                {contactSubjects.map((subject) => (
                                    <option key={subject} value={subject}>
                                        {subject}
                                    </option>
                                ))}
                            </select>
                        </label>
                        <label>
                            Nội dung chi tiết
                            <textarea value={form.detail} onChange={(event) => updateForm("detail", event.target.value)} rows={6} required />
                        </label>
                        <label className="support-upload">
                            Đính kèm hình ảnh hoặc tài liệu
                            <input type="file" multiple accept="image/*,.pdf,.doc,.docx" onChange={handleFiles} />
                            <span>{attachments.length ? `${attachments.length} tệp đã chọn` : "Chọn tối đa 3 tệp, mỗi tệp dưới 1.5MB"}</span>
                        </label>
                        <label className="support-check">
                            <input
                                type="checkbox"
                                checked={form.acceptedTerms}
                                onChange={(event) => updateForm("acceptedTerms", event.target.checked)}
                            />
                            Tôi xác nhận thông tin đã nhập là chính xác và đồng ý để Ban quản lý liên hệ xử lý yêu cầu.
                        </label>

                        {formMessage && <div className={`support-message ${formMessage.type}`}>{formMessage.text}</div>}
                        <button className="support-submit" type="submit" disabled={submitting}>
                            {submitting ? "Đang gửi..." : "Gửi yêu cầu"}
                        </button>
                    </form>

                    <aside className="support-side-stack">
                        <form className="support-lookup-card" onSubmit={handleLookup}>
                            <div className="support-section-heading">
                                <span>Tra cứu</span>
                                <h2>Yêu cầu đã gửi</h2>
                            </div>
                            <input
                                placeholder="Mã yêu cầu"
                                value={lookup.requestCode}
                                onChange={(event) => setLookup((prev) => ({ ...prev, requestCode: event.target.value }))}
                            />
                            <input
                                type="email"
                                placeholder="Email đăng ký"
                                value={lookup.email}
                                onChange={(event) => setLookup((prev) => ({ ...prev, email: event.target.value }))}
                            />
                            <button type="submit">Tra cứu trạng thái</button>
                            {lookupMessage && <p className="support-lookup-message">{lookupMessage}</p>}
                            <div className="support-result-list">
                                {lookupResults.map((item) => (
                                    <article className="support-result-card" key={item._id || item.requestCode}>
                                        <strong>{item.requestCode}</strong>
                                        <span>{formatDate(item.createdAt)}</span>
                                        <span>{item.requestType}</span>
                                        <em>{statusLabels[item.status] || item.status}</em>
                                    </article>
                                ))}
                            </div>
                        </form>

                        <article className="support-map-card">
                            <div className="support-section-heading">
                                <span>Bản đồ</span>
                                <h2>Vị trí nhà thi đấu</h2>
                            </div>
                            <iframe
                                title="Bản đồ vị trí Nhà thi đấu TVU"
                                src="https://www.google.com/maps?q=Tr%C6%B0%E1%BB%9Dng%20%C4%90%E1%BA%A1i%20h%E1%BB%8Dc%20Tr%C3%A0%20Vinh&output=embed"
                                loading="lazy"
                            />
                            <a
                                href="https://www.google.com/maps/dir/?api=1&destination=Tr%C6%B0%E1%BB%9Dng%20%C4%90%E1%BA%A1i%20h%E1%BB%8Dc%20Tr%C3%A0%20Vinh"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Chỉ đường
                            </a>
                        </article>
                    </aside>
                </section>

                <section className="support-faq">
                    <div className="support-section-heading">
                        <span>FAQ</span>
                        <h2>Hỗ trợ nhanh</h2>
                    </div>
                    <div className="support-faq-grid">
                        {faqItems.map((item) => (
                            <details className="support-faq-item" key={item.question}>
                                <summary>{item.question}</summary>
                                <p>{item.answer}</p>
                            </details>
                        ))}
                    </div>
                </section>
            </main>

            <PublicFooter />
        </div>
    );
}
