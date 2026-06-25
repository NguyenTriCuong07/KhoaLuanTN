import { useEffect, useMemo, useState } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { apiClient } from "../api/client.js";
import RoleGate from "../components/RoleGate.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const initialVoucherForm = {
    code: "",
    discountPercent: 10,
    startDate: "",
    endDate: "",
    status: "active",
    usageLimit: 0,
    note: "",
};

const requestTypes = [
    "",
    "Đặt sân",
    "Hủy lịch đặt",
    "Phản ánh thiết bị",
    "Báo sự cố cơ sở vật chất",
    "Hỗ trợ thanh toán",
    "Góp ý dịch vụ",
    "Khác",
];

const contactStatusLabels = {
    new: "Mới tiếp nhận",
    processing: "Đang xử lý",
    responded: "Đã phản hồi",
    completed: "Hoàn thành",
};

const voucherStatusLabels = {
    active: "Đang áp dụng",
    inactive: "Tạm tắt",
    expired: "Đã hết hạn",
};

const voucherStatusOptions = Object.entries(voucherStatusLabels);

function toInputDate(value) {
    if (!value) {
        return "";
    }
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? "" : date.toISOString().slice(0, 10);
}

function formatDate(value) {
    return value ? new Date(value).toLocaleDateString("vi-VN") : "Đang cập nhật";
}

function formatDateTime(value) {
    return value ? new Date(value).toLocaleString("vi-VN") : "Đang cập nhật";
}

function buildVoucherPayload(form) {
    const code = form.code.trim().toUpperCase();
    const discountPercent = Number(form.discountPercent);
    const usageLimit = Number(form.usageLimit || 0);
    const startDate = new Date(`${form.startDate}T00:00:00`);
    const endDate = new Date(`${form.endDate}T23:59:59`);

    if (!code) {
        throw new Error("Vui lòng nhập mã giảm giá.");
    }
    if (!Number.isInteger(discountPercent) || discountPercent < 0 || discountPercent > 100) {
        throw new Error("Chiết khấu phải là số nguyên từ 0 đến 100.");
    }
    if (!Number.isInteger(usageLimit) || usageLimit < 0) {
        throw new Error("Giới hạn lượt dùng phải là số nguyên không âm.");
    }
    if (Number.isNaN(startDate.getTime()) || Number.isNaN(endDate.getTime())) {
        throw new Error("Vui lòng chọn ngày bắt đầu và ngày kết thúc.");
    }
    if (endDate.getTime() < startDate.getTime()) {
        throw new Error("Ngày kết thúc phải bằng hoặc sau ngày bắt đầu.");
    }

    return {
        code,
        discountPercent,
        startDate: startDate.toISOString(),
        endDate: endDate.toISOString(),
        status: form.status,
        usageLimit,
        note: form.note,
    };
}

export default function OtherManagementPage() {
    const { user } = useAuth();
    const location = useLocation();
    const activeTab = location.pathname.endsWith("/contacts") ? "contacts" : "vouchers";
    const canManageVouchers = user?.role === "admin";
    const [vouchers, setVouchers] = useState([]);
    const [contacts, setContacts] = useState([]);
    const [voucherFilters, setVoucherFilters] = useState({ code: "", status: "" });
    const [contactFilters, setContactFilters] = useState({ status: "", requestType: "", email: "" });
    const [voucherForm, setVoucherForm] = useState(initialVoucherForm);
    const [editingVoucherId, setEditingVoucherId] = useState("");
    const [selectedContact, setSelectedContact] = useState(null);
    const [contactResponse, setContactResponse] = useState("");
    const [message, setMessage] = useState("");

    const voucherStats = useMemo(() => {
        return vouchers.reduce(
            (acc, item) => {
                acc.total += 1;
                acc[item.status] = (acc[item.status] || 0) + 1;
                return acc;
            },
            { total: 0, active: 0, inactive: 0, expired: 0 }
        );
    }, [vouchers]);

    const contactStats = useMemo(() => {
        return contacts.reduce(
            (acc, item) => {
                acc.total += 1;
                acc[item.status] = (acc[item.status] || 0) + 1;
                return acc;
            },
            { total: 0, new: 0, processing: 0, responded: 0, completed: 0 }
        );
    }, [contacts]);

    const loadVouchers = (nextFilters = voucherFilters) => {
        apiClient.getVouchers(nextFilters).then(setVouchers).catch((error) => setMessage(error.message));
    };

    const loadContacts = (nextFilters = contactFilters) => {
        apiClient.getContactRequests(nextFilters).then(setContacts).catch((error) => setMessage(error.message));
    };

    useEffect(() => {
        if (canManageVouchers) {
            loadVouchers();
        }
        loadContacts();
    }, [canManageVouchers]);

    const handleVoucherSubmit = async (event) => {
        event.preventDefault();
        setMessage("");
        try {
            const payload = buildVoucherPayload(voucherForm);
            if (editingVoucherId) {
                await apiClient.updateVoucher(editingVoucherId, payload);
                setMessage("Đã cập nhật mã giảm giá.");
            } else {
                await apiClient.createVoucher(payload);
                setMessage("Đã thêm mã giảm giá mới.");
            }
            setVoucherForm(initialVoucherForm);
            setEditingVoucherId("");
            loadVouchers();
        } catch (error) {
            setMessage(error.message);
        }
    };

    const handleEditVoucher = (voucher) => {
        setEditingVoucherId(voucher._id);
        setVoucherForm({
            code: voucher.code,
            discountPercent: voucher.discountPercent,
            startDate: toInputDate(voucher.startDate),
            endDate: toInputDate(voucher.endDate),
            status: voucher.status,
            usageLimit: voucher.usageLimit || 0,
            note: voucher.note || "",
        });
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const handleDeleteVoucher = async (id) => {
        if (!window.confirm("Xóa mã giảm giá này?")) {
            return;
        }
        setMessage("");
        try {
            await apiClient.deleteVoucher(id);
            setMessage("Đã xóa mã giảm giá.");
            loadVouchers();
        } catch (error) {
            setMessage(error.message);
        }
    };

    const updateContact = async (id, status) => {
        setMessage("");
        try {
            await apiClient.updateContactRequest(id, {
                status,
                response: contactResponse,
            });
            setMessage("Đã cập nhật yêu cầu liên hệ.");
            setSelectedContact(null);
            setContactResponse("");
            loadContacts();
        } catch (error) {
            setMessage(error.message);
        }
    };

    const heroTitle = activeTab === "contacts" ? "Quản lý yêu cầu liên hệ" : "Quản lý mã giảm giá";
    const heroDescription =
        activeTab === "contacts"
            ? "Theo dõi yêu cầu hỗ trợ, phản hồi người dùng và cập nhật trạng thái xử lý."
            : "Theo dõi mã khuyến mãi, thời hạn áp dụng và hiệu lực sử dụng cho người dùng.";

    if (!canManageVouchers && activeTab === "vouchers") {
        return <Navigate to="/app/other/contacts" replace />;
    }

    return (
        <RoleGate allowed={["admin", "manager"]}>
            <section className="grid-stack other-management-page">
                <div className="card other-hero-card">
                    <div>
                        <p className="eyebrow">Quản lý Khác</p>
                        <h2>{heroTitle}</h2>
                        <p>{heroDescription}</p>
                    </div>
                </div>

                {message && <div className="notice">{message}</div>}

                {canManageVouchers && activeTab === "vouchers" && (
                    <VoucherTab
                        filters={voucherFilters}
                        setFilters={setVoucherFilters}
                        onFilter={loadVouchers}
                        stats={voucherStats}
                        form={voucherForm}
                        setForm={setVoucherForm}
                        editingId={editingVoucherId}
                        onSubmit={handleVoucherSubmit}
                        onCancelEdit={() => {
                            setVoucherForm(initialVoucherForm);
                            setEditingVoucherId("");
                        }}
                        vouchers={vouchers}
                        onEdit={handleEditVoucher}
                        onDelete={handleDeleteVoucher}
                    />
                )}

                {activeTab === "contacts" && (
                    <ContactTab
                        filters={contactFilters}
                        setFilters={setContactFilters}
                        onFilter={loadContacts}
                        stats={contactStats}
                        contacts={contacts}
                        selectedContact={selectedContact}
                        setSelectedContact={(contact) => {
                            setSelectedContact(contact);
                            setContactResponse(contact?.response || "");
                        }}
                        response={contactResponse}
                        setResponse={setContactResponse}
                        onUpdate={updateContact}
                    />
                )}
            </section>
        </RoleGate>
    );
}

function VoucherTab({ filters, setFilters, onFilter, stats, form, setForm, editingId, onSubmit, onCancelEdit, vouchers, onEdit, onDelete }) {
    return (
        <>
            <div className="other-stat-grid">
                <article><span>Tổng mã</span><strong>{stats.total}</strong></article>
                <article><span>Đang áp dụng</span><strong>{stats.active}</strong></article>
                <article><span>Tạm tắt</span><strong>{stats.inactive}</strong></article>
                <article><span>Đã hết hạn</span><strong>{stats.expired}</strong></article>
            </div>

            <div className="card">
                <h3>{editingId ? "Cập nhật mã giảm giá" : "Thêm mã giảm giá"}</h3>
                <form className="other-form-grid" onSubmit={onSubmit}>
                    <label>
                        Mã giảm giá
                        <input value={form.code} onChange={(event) => setForm((prev) => ({ ...prev, code: event.target.value.toUpperCase() }))} required />
                    </label>
                    <label>
                        Chiết khấu (%)
                        <input type="number" min="0" max="100" value={form.discountPercent} onChange={(event) => setForm((prev) => ({ ...prev, discountPercent: event.target.value }))} required />
                    </label>
                    <label>
                        Ngày bắt đầu
                        <input type="date" value={form.startDate} onChange={(event) => setForm((prev) => ({ ...prev, startDate: event.target.value }))} required />
                    </label>
                    <label>
                        Ngày kết thúc
                        <input type="date" value={form.endDate} onChange={(event) => setForm((prev) => ({ ...prev, endDate: event.target.value }))} required />
                    </label>
                    <label>
                        Trạng thái
                        <select value={form.status} onChange={(event) => setForm((prev) => ({ ...prev, status: event.target.value }))}>
                            {voucherStatusOptions.map(([value, label]) => (
                                <option key={value} value={value}>{label}</option>
                            ))}
                        </select>
                    </label>
                    <label>
                        Giới hạn lượt dùng
                        <input type="number" min="0" value={form.usageLimit} onChange={(event) => setForm((prev) => ({ ...prev, usageLimit: event.target.value }))} />
                    </label>
                    <label className="wide">
                        Ghi chú
                        <input value={form.note} onChange={(event) => setForm((prev) => ({ ...prev, note: event.target.value }))} />
                    </label>
                    <div className="other-form-actions">
                        <button className="primary-action" type="submit">{editingId ? "Cập nhật" : "Thêm mã"}</button>
                        {editingId && <button className="ghost" type="button" onClick={onCancelEdit}>Hủy sửa</button>}
                    </div>
                </form>
            </div>

            <div className="card">
                <form className="management-filters" onSubmit={(event) => { event.preventDefault(); onFilter(); }}>
                    <label>
                        Mã giảm giá
                        <input value={filters.code} onChange={(event) => setFilters((prev) => ({ ...prev, code: event.target.value }))} placeholder="DEMO, EVENT..." />
                    </label>
                    <label>
                        Hạn sử dụng
                        <select value={filters.status} onChange={(event) => setFilters((prev) => ({ ...prev, status: event.target.value }))}>
                            <option value="">Tất cả</option>
                            {voucherStatusOptions.map(([value, label]) => (
                                <option key={value} value={value}>{label}</option>
                            ))}
                        </select>
                    </label>
                    <button className="ghost" type="submit">Tìm kiếm</button>
                    <button
                        className="ghost"
                        type="button"
                        onClick={() => {
                            const nextFilters = { code: "", status: "" };
                            setFilters(nextFilters);
                            onFilter(nextFilters);
                        }}
                    >
                        Làm mới
                    </button>
                </form>

                <div className="table voucher-table">
                    <div className="table-row table-head">
                        <span>#</span>
                        <span>Mã giảm giá</span>
                        <span>Chiết khấu</span>
                        <span>Ngày bắt đầu</span>
                        <span>Ngày kết thúc</span>
                        <span>Trạng thái</span>
                        <span>Thao tác</span>
                    </div>
                    {vouchers.map((voucher, index) => (
                        <div className="table-row" key={voucher._id}>
                            <span>{index + 1}</span>
                            <strong>{voucher.code}</strong>
                            <span>{voucher.discountPercent}%</span>
                            <span>{formatDate(voucher.startDate)}</span>
                            <span>{formatDate(voucher.endDate)}</span>
                            <span className={`status ${voucher.status}`}>{voucherStatusLabels[voucher.status] || voucher.status}</span>
                            <span className="action-group">
                                <button className="ghost" type="button" onClick={() => onEdit(voucher)}>Sửa</button>
                                <button className="ghost danger" type="button" onClick={() => onDelete(voucher._id)}>Xóa</button>
                            </span>
                        </div>
                    ))}
                    {vouchers.length === 0 && <div className="table-row empty-row"><span>Chưa có mã giảm giá phù hợp.</span></div>}
                </div>
            </div>
        </>
    );
}

function ContactTab({ filters, setFilters, onFilter, stats, contacts, selectedContact, setSelectedContact, response, setResponse, onUpdate }) {
    return (
        <>
            <div className="other-stat-grid contact-stats">
                <article><span>Tổng yêu cầu</span><strong>{stats.total}</strong></article>
                <article><span>Mới tiếp nhận</span><strong>{stats.new}</strong></article>
                <article><span>Đang xử lý</span><strong>{stats.processing}</strong></article>
                <article><span>Đã phản hồi</span><strong>{stats.responded}</strong></article>
                <article><span>Hoàn thành</span><strong>{stats.completed}</strong></article>
            </div>

            <div className="card">
                <form className="management-filters" onSubmit={(event) => { event.preventDefault(); onFilter(); }}>
                    <label>
                        Email
                        <input value={filters.email} onChange={(event) => setFilters((prev) => ({ ...prev, email: event.target.value }))} placeholder="email@tvu.edu.vn" />
                    </label>
                    <label>
                        Loại yêu cầu
                        <select value={filters.requestType} onChange={(event) => setFilters((prev) => ({ ...prev, requestType: event.target.value }))}>
                            {requestTypes.map((type) => <option key={type || "all"} value={type}>{type || "Tất cả"}</option>)}
                        </select>
                    </label>
                    <label>
                        Trạng thái
                        <select value={filters.status} onChange={(event) => setFilters((prev) => ({ ...prev, status: event.target.value }))}>
                            <option value="">Tất cả trạng thái</option>
                            <option value="new">Mới tiếp nhận</option>
                            <option value="processing">Đang xử lý</option>
                            <option value="responded">Đã phản hồi</option>
                            <option value="completed">Hoàn thành</option>
                        </select>
                    </label>
                    <button className="ghost" type="submit">Lọc</button>
                    <button
                        className="ghost"
                        type="button"
                        onClick={() => {
                            const nextFilters = { status: "", requestType: "", email: "" };
                            setFilters(nextFilters);
                            onFilter(nextFilters);
                        }}
                    >
                        Xóa lọc
                    </button>
                </form>

                <div className="table contact-request-table">
                    <div className="table-row table-head">
                        <span>Mã yêu cầu</span>
                        <span>Người gửi</span>
                        <span>Loại yêu cầu</span>
                        <span>Ngày gửi</span>
                        <span>Trạng thái</span>
                        <span>Thao tác</span>
                    </div>
                    {contacts.map((contact) => (
                        <div className="table-row" key={contact._id}>
                            <strong>{contact.requestCode}</strong>
                            <span>{contact.fullName}<small>{contact.email}</small></span>
                            <span>{contact.requestType}</span>
                            <span>{formatDateTime(contact.createdAt)}</span>
                            <span className={`status ${contact.status}`}>{contactStatusLabels[contact.status]}</span>
                            <span className="action-group">
                                <button className="ghost" type="button" onClick={() => setSelectedContact(contact)}>Xem chi tiết</button>
                                <button className="ghost" type="button" onClick={() => onUpdate(contact._id, "processing")}>Đang xử lý</button>
                                <button className="ghost" type="button" onClick={() => onUpdate(contact._id, "completed")}>Hoàn thành</button>
                            </span>
                        </div>
                    ))}
                    {contacts.length === 0 && <div className="table-row empty-row"><span>Chưa có yêu cầu liên hệ phù hợp.</span></div>}
                </div>
            </div>

            {selectedContact && (
                <div className="modal-backdrop" role="presentation" onClick={() => setSelectedContact(null)}>
                    <article className="facility-detail-modal contact-detail-modal" role="dialog" aria-modal="true" onClick={(event) => event.stopPropagation()}>
                        <div className="modal-head">
                            <div>
                                <h2>{selectedContact.subject}</h2>
                                <p>{selectedContact.requestCode} · {selectedContact.fullName}</p>
                            </div>
                            <button className="modal-close" type="button" onClick={() => setSelectedContact(null)}>×</button>
                        </div>
                        <div className="contact-detail-grid">
                            <section>
                                <h3>Thông tin người gửi</h3>
                                <p><strong>Email:</strong> {selectedContact.email}</p>
                                <p><strong>Số điện thoại:</strong> {selectedContact.phone}</p>
                                <p><strong>Đơn vị:</strong> {selectedContact.unit || "Chưa cập nhật"}</p>
                                <p><strong>Mã SV/CB:</strong> {selectedContact.identityCode || "Không có"}</p>
                            </section>
                            <section>
                                <h3>Nội dung yêu cầu</h3>
                                <p><strong>Loại yêu cầu:</strong> {selectedContact.requestType}</p>
                                <p><strong>Trạng thái:</strong> {contactStatusLabels[selectedContact.status]}</p>
                                <p className="contact-detail-content">{selectedContact.detail}</p>
                            </section>
                            <label className="wide">
                                Nội dung phản hồi
                                <textarea value={response} onChange={(event) => setResponse(event.target.value)} rows={5} />
                            </label>
                        </div>
                        <div className="modal-actions">
                            <button className="ghost" type="button" onClick={() => onUpdate(selectedContact._id, "processing")}>Đang xử lý</button>
                            <button className="ghost" type="button" onClick={() => onUpdate(selectedContact._id, "responded")}>Đã phản hồi</button>
                            <button className="ghost" type="button" onClick={() => onUpdate(selectedContact._id, "completed")}>Hoàn thành</button>
                            <button className="ghost" type="button" onClick={() => setSelectedContact(null)}>Đóng</button>
                        </div>
                    </article>
                </div>
            )}
        </>
    );
}
