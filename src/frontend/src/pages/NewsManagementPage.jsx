import { useEffect, useMemo, useState } from "react";
import { apiClient } from "../api/client.js";
import RoleGate from "../components/RoleGate.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { NEWS_CATEGORIES, loadNewsItems, markNewsItemDeleted, normalizeNewsItem, saveNewsItems } from "../data/newsStore.js";

const makeEmptyForm = (category = NEWS_CATEGORIES[0]) => ({
    title: "",
    category,
    summary: "",
    content: "",
    date: new Date().toISOString().slice(0, 10),
    status: "draft",
    featured: false,
    important: false,
    imageType: "schedule",
    imageUrl: "",
});

const statusLabels = {
    published: "Đã xuất bản",
    draft: "Bản nháp",
    hidden: "Đã ẩn",
};

const imageTypeLabels = {
    schedule: "Sân thể thao",
    football: "Bóng đá",
    maintenance: "Bảo trì",
    rules: "Quy định",
    event: "Sự kiện",
    volleyball: "Bóng chuyền",
    basketball: "Bóng rổ",
    facility: "Cơ sở vật chất",
};

const MAX_NEWS_IMAGE_SIZE = 12 * 1024 * 1024;
const MAX_NEWS_IMAGE_EDGE = 1200;
const MAX_NEWS_IMAGE_DATA_URL_LENGTH = 1.4 * 1024 * 1024;

function formatDate(value) {
    return value ? new Date(value).toLocaleDateString("vi-VN") : "Chưa cập nhật";
}

function loadDeviceImage(src) {
    return new Promise((resolve, reject) => {
        const image = new Image();
        image.onload = () => resolve(image);
        image.onerror = reject;
        image.src = src;
    });
}

async function readNewsImageFile(file, onLoad, onError) {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
        onError("Vui lòng chọn đúng file hình ảnh.");
        return;
    }
    if (file.size > MAX_NEWS_IMAGE_SIZE) {
        onError("Ảnh quá lớn. Vui lòng chọn ảnh dưới 12MB.");
        return;
    }

    const sourceUrl = URL.createObjectURL(file);
    try {
        const image = await loadDeviceImage(sourceUrl);
        const ratio = Math.min(1, MAX_NEWS_IMAGE_EDGE / Math.max(image.width, image.height));
        const width = Math.max(1, Math.round(image.width * ratio));
        const height = Math.max(1, Math.round(image.height * ratio));
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;

        const context = canvas.getContext("2d");
        context.fillStyle = "#ffffff";
        context.fillRect(0, 0, width, height);
        context.drawImage(image, 0, 0, width, height);

        let quality = 0.82;
        let imageUrl = canvas.toDataURL("image/jpeg", quality);
        while (imageUrl.length > MAX_NEWS_IMAGE_DATA_URL_LENGTH && quality > 0.46) {
            quality -= 0.08;
            imageUrl = canvas.toDataURL("image/jpeg", quality);
        }

        if (imageUrl.length > MAX_NEWS_IMAGE_DATA_URL_LENGTH) {
            onError("Ảnh vẫn còn quá lớn sau khi nén. Vui lòng chọn ảnh nhỏ hơn.");
            return;
        }

        onLoad(imageUrl);
    } catch {
        onError("Không thể đọc ảnh. Vui lòng chọn ảnh khác.");
    } finally {
        URL.revokeObjectURL(sourceUrl);
    }
}

function NewsImagePreview({ item, className }) {
    if (item.imageUrl) {
        return <img className={`${className} uploaded`} src={item.imageUrl} alt={item.title || "Ảnh bài viết"} />;
    }

    return <div className={`${className} news-image-${item.imageType || "schedule"}`} />;
}

function toNewsPayload(form) {
    return {
        title: form.title.trim(),
        category: form.category,
        summary: form.summary.trim(),
        content: form.content.trim(),
        imageUrl: form.imageUrl || undefined,
        imageType: form.imageType,
        status: form.status,
        featured: form.featured,
        important: form.important,
        publishedAt: form.date,
    };
}

export default function NewsManagementPage() {
    const { user } = useAuth();
    const isAdmin = user?.role === "admin";
    const [items, setItems] = useState(loadNewsItems);
    const [categories, setCategories] = useState(NEWS_CATEGORIES.map((name, index) => ({ name, status: "active", sortOrder: index })));
    const [form, setForm] = useState(makeEmptyForm());
    const [categoryForm, setCategoryForm] = useState({ name: "", description: "" });
    const [editingId, setEditingId] = useState("");
    const [filters, setFilters] = useState({ keyword: "", category: "", status: "" });
    const [selectedNews, setSelectedNews] = useState(null);
    const [message, setMessage] = useState("");
    const [isSaving, setIsSaving] = useState(false);

    const activeCategories = useMemo(
        () => categories.filter((category) => category.status !== "hidden"),
        [categories]
    );

    const refreshNews = () =>
        apiClient.getNews().then((articles) => {
            setItems(articles.map(normalizeNewsItem));
        });

    const refreshCategories = () =>
        apiClient.getNewsCategories().then((nextCategories) => {
            setCategories(nextCategories);
            const firstCategory = nextCategories.find((category) => category.status !== "hidden")?.name || NEWS_CATEGORIES[0];
            setForm((prev) => ({
                ...prev,
                category: nextCategories.some((category) => category.name === prev.category && category.status !== "hidden")
                    ? prev.category
                    : firstCategory,
            }));
        });

    useEffect(() => {
        Promise.all([refreshNews(), refreshCategories()]).catch(() => {
            setMessage("Không thể kết nối API tin tức. Tạm thời hiển thị dữ liệu cục bộ.");
        });
    }, []);

    const stats = useMemo(() => {
        return items.reduce(
            (acc, item) => {
                acc.total += 1;
                acc[item.status] = (acc[item.status] || 0) + 1;
                if (item.featured) acc.featured += 1;
                if (item.important) acc.important += 1;
                return acc;
            },
            { total: 0, published: 0, draft: 0, hidden: 0, featured: 0, important: 0 }
        );
    }, [items]);

    const filteredItems = useMemo(() => {
        const keyword = filters.keyword.trim().toLowerCase();
        return items.filter((item) => {
            const text = `${item.title} ${item.summary} ${item.category}`.toLowerCase();
            return (
                (!keyword || text.includes(keyword)) &&
                (!filters.category || item.category === filters.category) &&
                (!filters.status || item.status === filters.status)
            );
        });
    }, [items, filters]);

    const persistLocal = (nextItems) => {
        try {
            saveNewsItems(nextItems);
            setItems(nextItems);
            return true;
        } catch {
            setMessage("Không thể lưu bài viết vì dung lượng ảnh quá lớn. Vui lòng xóa bớt ảnh hoặc chọn ảnh nhỏ hơn.");
            return false;
        }
    };

    const resetForm = () => {
        setForm(makeEmptyForm(activeCategories[0]?.name || NEWS_CATEGORIES[0]));
        setEditingId("");
        setSelectedNews(null);
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setMessage("");

        if (!form.title.trim() || !form.summary.trim() || !form.content.trim()) {
            setMessage("Vui lòng nhập đầy đủ tiêu đề, mô tả ngắn và nội dung bài viết.");
            return;
        }
        if (!form.category) {
            setMessage("Vui lòng chọn danh mục cho bài viết.");
            return;
        }

        setIsSaving(true);
        try {
            if (editingId) {
                const editingItem = items.find((item) => item.id === editingId);
                if (editingItem?._id) {
                    await apiClient.updateNews(editingItem._id, toNewsPayload(form));
                    await refreshNews();
                } else {
                    const nextItems = items.map((item) => (item.id === editingId ? { ...item, ...form } : item));
                    if (!persistLocal(nextItems)) return;
                }
                setMessage("Đã cập nhật bài viết.");
            } else {
                await apiClient.createNews(toNewsPayload(form));
                await refreshNews();
                setMessage("Đã thêm bài viết mới.");
            }
            resetForm();
        } catch (error) {
            setMessage(error.message || "Không thể lưu bài viết.");
        } finally {
            setIsSaving(false);
        }
    };

    const handleEdit = (item) => {
        setEditingId(item.id);
        setForm({
            title: item.title,
            category: item.category,
            summary: item.summary,
            content: item.content,
            date: item.date,
            status: item.status,
            featured: item.featured,
            important: item.important,
            imageType: item.imageType,
            imageUrl: item.imageUrl || "",
        });
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const handleImageChange = (event) => {
        const file = event.target.files?.[0];
        readNewsImageFile(
            file,
            (imageUrl) => {
                setForm((prev) => ({ ...prev, imageUrl }));
                setMessage("Đã tải ảnh lên. Nhấn lưu để áp dụng cho bài viết.");
            },
            setMessage
        );
        event.target.value = "";
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Xóa bài viết này?")) return;
        const item = items.find((entry) => entry.id === id);
        try {
            if (item?._id) {
                await apiClient.deleteNews(item._id);
                markNewsItemDeleted(item);
                await refreshNews();
            } else {
                markNewsItemDeleted(item);
                persistLocal(items.filter((entry) => entry.id !== id));
            }
            setMessage("Đã xóa bài viết.");
        } catch (error) {
            setMessage(error.message || "Không thể xóa bài viết.");
        }
    };

    const updateStatus = async (id, status) => {
        const item = items.find((entry) => entry.id === id);
        try {
            if (item?._id) {
                await apiClient.updateNews(item._id, { status });
                await refreshNews();
            } else {
                persistLocal(items.map((entry) => (entry.id === id ? { ...entry, status } : entry)));
            }
            setMessage("Đã cập nhật trạng thái bài viết.");
        } catch (error) {
            setMessage(error.message || "Không thể cập nhật trạng thái bài viết.");
        }
    };

    const handleCategorySubmit = async (event) => {
        event.preventDefault();
        setMessage("");
        if (!categoryForm.name.trim()) {
            setMessage("Vui lòng nhập tên danh mục.");
            return;
        }

        try {
            await apiClient.createNewsCategory({ ...categoryForm, status: "active" });
            await refreshCategories();
            setCategoryForm({ name: "", description: "" });
            setMessage("Đã thêm danh mục tin tức.");
        } catch (error) {
            setMessage(error.message || "Không thể thêm danh mục.");
        }
    };

    const updateCategoryStatus = async (category, status) => {
        try {
            await apiClient.updateNewsCategory(category._id, { status });
            await refreshCategories();
            setMessage("Đã cập nhật danh mục.");
        } catch (error) {
            setMessage(error.message || "Không thể cập nhật danh mục.");
        }
    };

    const deleteCategory = async (category) => {
        if (!window.confirm("Xóa danh mục này?")) return;
        try {
            await apiClient.deleteNewsCategory(category._id);
            await refreshCategories();
            setMessage("Đã xóa danh mục.");
        } catch (error) {
            setMessage(error.message || "Không thể xóa danh mục.");
        }
    };

    return (
        <RoleGate allowed={["admin", "manager"]}>
            <section className="grid-stack news-admin-page">
                <div className="card news-admin-hero">
                    <div>
                        <p className="eyebrow">Quản lý nội dung</p>
                        <h2>Quản lý tin tức</h2>
                        <p>Theo dõi, tạo mới, chỉnh sửa và xuất bản tin tức cho trang công khai của nhà thi đấu.</p>
                    </div>
                    <button className="primary-action" type="button" onClick={resetForm}>
                        Tạo bài viết mới
                    </button>
                </div>

                {message && <div className="notice">{message}</div>}

                <div className="news-admin-stats">
                    <article><span>Tổng bài viết</span><strong>{stats.total}</strong></article>
                    <article><span>Đã xuất bản</span><strong>{stats.published}</strong></article>
                    <article><span>Bản nháp</span><strong>{stats.draft}</strong></article>
                    <article><span>Nổi bật</span><strong>{stats.featured}</strong></article>
                    <article><span>Quan trọng</span><strong>{stats.important}</strong></article>
                </div>

                <div className="card news-admin-list-card">
                    <div className="news-admin-list-head">
                        <div>
                            <h3>Danh mục tin tức</h3>
                            <p>{categories.length} danh mục đang quản lý</p>
                        </div>
                    </div>
                    <form className="management-filters" onSubmit={handleCategorySubmit}>
                        <label>
                            Tên danh mục
                            <input
                                value={categoryForm.name}
                                onChange={(event) => setCategoryForm((prev) => ({ ...prev, name: event.target.value }))}
                                placeholder="Ví dụ: Thông báo"
                            />
                        </label>
                        <label>
                            Mô tả
                            <input
                                value={categoryForm.description}
                                onChange={(event) => setCategoryForm((prev) => ({ ...prev, description: event.target.value }))}
                                placeholder="Mô tả ngắn cho danh mục"
                            />
                        </label>
                        <button className="primary-action" type="submit">
                            Thêm danh mục
                        </button>
                    </form>
                    <div className="news-admin-table">
                        <div className="news-admin-row news-admin-row-head">
                            <span>Danh mục</span>
                            <span>Slug</span>
                            <span>Trạng thái</span>
                            <span>Thao tác</span>
                        </div>
                        {categories.map((category) => (
                            <article className="news-admin-row" key={category._id || category.name}>
                                <div className="news-admin-title-cell">
                                    <div>
                                        <strong>{category.name}</strong>
                                        <small>{category.description || "Chưa có mô tả"}</small>
                                    </div>
                                </div>
                                <span>{category.slug || "-"}</span>
                                <span className={`status ${category.status}`}>{category.status === "hidden" ? "Đã ẩn" : "Đang dùng"}</span>
                                <div className="news-admin-row-actions">
                                    {category._id && (
                                        category.status === "hidden" ? (
                                            <button className="ghost" type="button" onClick={() => updateCategoryStatus(category, "active")}>
                                                Hiện
                                            </button>
                                        ) : (
                                            <button className="ghost" type="button" onClick={() => updateCategoryStatus(category, "hidden")}>
                                                Ẩn
                                            </button>
                                        )
                                    )}
                                    {isAdmin && category._id && (
                                        <button className="ghost danger" type="button" onClick={() => deleteCategory(category)}>
                                            Xóa
                                        </button>
                                    )}
                                </div>
                            </article>
                        ))}
                    </div>
                </div>

                <div className="card news-admin-form-card">
                    <h3>{editingId ? "Cập nhật bài viết" : "Thêm bài viết mới"}</h3>
                    <form className="news-admin-form" onSubmit={handleSubmit}>
                        <label className="wide">
                            Tiêu đề bài viết
                            <input
                                value={form.title}
                                onChange={(event) => setForm((prev) => ({ ...prev, title: event.target.value }))}
                                placeholder="Ví dụ: Thông báo lịch bảo trì nhà thi đấu tháng 6"
                            />
                        </label>
                        <label>
                            Danh mục
                            <select
                                value={form.category}
                                onChange={(event) => setForm((prev) => ({ ...prev, category: event.target.value }))}
                            >
                                {activeCategories.map((category) => (
                                    <option key={category.name} value={category.name}>{category.name}</option>
                                ))}
                            </select>
                        </label>
                        <label>
                            Ngày đăng
                            <input
                                type="date"
                                value={form.date}
                                onChange={(event) => setForm((prev) => ({ ...prev, date: event.target.value }))}
                            />
                        </label>
                        <label>
                            Trạng thái
                            <select
                                value={form.status}
                                onChange={(event) => setForm((prev) => ({ ...prev, status: event.target.value }))}
                            >
                                <option value="draft">Bản nháp</option>
                                <option value="published">Đã xuất bản</option>
                                <option value="hidden">Đã ẩn</option>
                            </select>
                        </label>
                        <label>
                            Kiểu ảnh đại diện
                            <select
                                value={form.imageType}
                                onChange={(event) => setForm((prev) => ({ ...prev, imageType: event.target.value }))}
                            >
                                {Object.entries(imageTypeLabels).map(([value, label]) => (
                                    <option key={value} value={value}>{label}</option>
                                ))}
                            </select>
                        </label>
                        <div className="news-admin-upload wide">
                            <div>
                                <span>Ảnh đại diện từ thiết bị</span>
                                <p>Chọn ảnh JPG/PNG từ máy. Hệ thống sẽ tự nén ảnh để lưu cùng bài viết.</p>
                            </div>
                            <label className="news-upload-button">
                                Chọn ảnh
                                <input type="file" accept="image/*" onChange={handleImageChange} />
                            </label>
                            {form.imageUrl && (
                                <button
                                    className="ghost danger"
                                    type="button"
                                    onClick={() => setForm((prev) => ({ ...prev, imageUrl: "" }))}
                                >
                                    Xóa ảnh
                                </button>
                            )}
                            <NewsImagePreview item={form} className="news-upload-preview" />
                        </div>
                        <label className="wide">
                            Mô tả ngắn
                            <textarea
                                rows={3}
                                value={form.summary}
                                onChange={(event) => setForm((prev) => ({ ...prev, summary: event.target.value }))}
                                placeholder="Tóm tắt nội dung để hiển thị trên card tin tức."
                            />
                        </label>
                        <label className="wide">
                            Nội dung chi tiết
                            <textarea
                                rows={6}
                                value={form.content}
                                onChange={(event) => setForm((prev) => ({ ...prev, content: event.target.value }))}
                                placeholder="Nhập nội dung đầy đủ của bài viết..."
                            />
                        </label>
                        <div className="news-admin-checks">
                            <label>
                                <input
                                    type="checkbox"
                                    checked={form.featured}
                                    onChange={(event) => setForm((prev) => ({ ...prev, featured: event.target.checked }))}
                                />
                                Tin nổi bật
                            </label>
                            <label>
                                <input
                                    type="checkbox"
                                    checked={form.important}
                                    onChange={(event) => setForm((prev) => ({ ...prev, important: event.target.checked }))}
                                />
                                Thông báo quan trọng
                            </label>
                        </div>
                        <div className="news-admin-actions">
                            <button className="primary-action" type="submit" disabled={isSaving}>
                                {isSaving ? "Đang lưu..." : editingId ? "Cập nhật tin" : "Thêm tin"}
                            </button>
                            {editingId && (
                                <button className="ghost" type="button" onClick={resetForm}>
                                    Hủy sửa
                                </button>
                            )}
                        </div>
                    </form>
                </div>

                <div className="card news-admin-list-card">
                    <div className="news-admin-list-head">
                        <div>
                            <h3>Danh sách tin tức</h3>
                            <p>{filteredItems.length} bài viết phù hợp</p>
                        </div>
                    </div>

                    <form className="management-filters" onSubmit={(event) => event.preventDefault()}>
                        <label>
                            Từ khóa
                            <input
                                value={filters.keyword}
                                onChange={(event) => setFilters((prev) => ({ ...prev, keyword: event.target.value }))}
                                placeholder="Tìm theo tiêu đề, mô tả..."
                            />
                        </label>
                        <label>
                            Danh mục
                            <select
                                value={filters.category}
                                onChange={(event) => setFilters((prev) => ({ ...prev, category: event.target.value }))}
                            >
                                <option value="">Tất cả danh mục</option>
                                {categories.map((category) => (
                                    <option key={category.name} value={category.name}>{category.name}</option>
                                ))}
                            </select>
                        </label>
                        <label>
                            Trạng thái
                            <select
                                value={filters.status}
                                onChange={(event) => setFilters((prev) => ({ ...prev, status: event.target.value }))}
                            >
                                <option value="">Tất cả trạng thái</option>
                                <option value="published">Đã xuất bản</option>
                                <option value="draft">Bản nháp</option>
                                <option value="hidden">Đã ẩn</option>
                            </select>
                        </label>
                        <button
                            className="ghost"
                            type="button"
                            onClick={() => setFilters({ keyword: "", category: "", status: "" })}
                        >
                            Xóa lọc
                        </button>
                    </form>

                    <div className="news-admin-table">
                        <div className="news-admin-row news-admin-row-head">
                            <span>Bài viết</span>
                            <span>Danh mục</span>
                            <span>Ngày đăng</span>
                            <span>Trạng thái</span>
                            <span>Thao tác</span>
                        </div>
                        {filteredItems.map((item) => (
                            <article className="news-admin-row" key={item.id}>
                                <div className="news-admin-title-cell">
                                    <NewsImagePreview item={item} className="news-admin-thumb" />
                                    <div>
                                        <strong>{item.title}</strong>
                                        <small>{item.summary}</small>
                                        <div className="news-admin-tags">
                                            {item.featured && <em>Nổi bật</em>}
                                            {item.important && <em>Quan trọng</em>}
                                        </div>
                                    </div>
                                </div>
                                <span>{item.category}</span>
                                <span>{formatDate(item.date)}</span>
                                <span className={`status ${item.status}`}>{statusLabels[item.status]}</span>
                                <div className="news-admin-row-actions">
                                    <button className="ghost" type="button" onClick={() => setSelectedNews(item)}>
                                        Xem
                                    </button>
                                    <button className="ghost" type="button" onClick={() => handleEdit(item)}>
                                        Sửa
                                    </button>
                                    {item.status !== "published" ? (
                                        <button className="ghost" type="button" onClick={() => updateStatus(item.id, "published")}>
                                            Xuất bản
                                        </button>
                                    ) : (
                                        <button className="ghost" type="button" onClick={() => updateStatus(item.id, "hidden")}>
                                            Ẩn
                                        </button>
                                    )}
                                    {isAdmin && (
                                        <button className="ghost danger" type="button" onClick={() => handleDelete(item.id)}>
                                            Xóa
                                        </button>
                                    )}
                                </div>
                            </article>
                        ))}
                        {filteredItems.length === 0 && (
                            <div className="news-admin-empty">Chưa có bài viết phù hợp với bộ lọc hiện tại.</div>
                        )}
                    </div>
                </div>

                {selectedNews && (
                    <div className="modal-backdrop" role="presentation" onClick={() => setSelectedNews(null)}>
                        <article className="facility-detail-modal news-preview-modal" role="dialog" aria-modal="true" onClick={(event) => event.stopPropagation()}>
                            <div className="modal-head">
                                <div>
                                    <p className="eyebrow">{selectedNews.category}</p>
                                    <h2>{selectedNews.title}</h2>
                                    <p>{formatDate(selectedNews.date)} · {statusLabels[selectedNews.status]}</p>
                                </div>
                                <button className="modal-close" type="button" onClick={() => setSelectedNews(null)}>×</button>
                            </div>
                            <NewsImagePreview item={selectedNews} className="news-preview-image" />
                            <p className="news-preview-summary">{selectedNews.summary}</p>
                            <p>{selectedNews.content}</p>
                            <div className="modal-actions">
                                <button className="ghost" type="button" onClick={() => handleEdit(selectedNews)}>Sửa bài viết</button>
                                <button className="ghost" type="button" onClick={() => setSelectedNews(null)}>Đóng</button>
                            </div>
                        </article>
                    </div>
                )}
            </section>
        </RoleGate>
    );
}
