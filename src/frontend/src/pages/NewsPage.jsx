import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { apiClient } from "../api/client.js";
import PublicFooter from "../components/PublicFooter.jsx";
import { NEWS_CATEGORIES, loadNewsItems, normalizeNewsItem, repairMojibakeText } from "../data/newsStore.js";
import { PublicHeader } from "./PublicCourtsPage.jsx";

const ALL_CATEGORY = "Tất cả";

const upcomingEvents = [
    "12/06 - Bảo trì hệ thống chiếu sáng",
    "15/06 - Bóng chuyền giao hữu",
    "20/06 - Ngày hội thể thao sinh viên",
];

function formatDate(date) {
    return new Intl.DateTimeFormat("vi-VN", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
    }).format(new Date(date));
}

function normalize(value) {
    return value
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
}

function hasBrokenEncoding(value) {
    return typeof value === "string" && /�|ï¿½|\?ng b\?o/i.test(value);
}

function normalizeCategories(values) {
    const unique = new Map();
    values.forEach((value) => {
        const name = repairMojibakeText(value || "").trim();
        if (!name || hasBrokenEncoding(name)) return;
        unique.set(normalize(name), name);
    });
    return [ALL_CATEGORY, ...unique.values()];
}

function NewsImage({ article, className = "news-image" }) {
    if (article.imageUrl) {
        return <img className={`${className} uploaded`} src={article.imageUrl} alt={article.title || "Ảnh tin tức"} />;
    }

    return <div className={`${className} news-image-${article.imageType || "schedule"}`} />;
}

function getArticlePath(article) {
    return `/tin-tuc/${encodeURIComponent(article.slug || article.id)}`;
}

export default function NewsPage() {
    const [publicArticles, setPublicArticles] = useState(() =>
        loadNewsItems()
            .filter((article) => article.status === "published")
            .sort((a, b) => new Date(b.date) - new Date(a.date))
    );
    const [categories, setCategories] = useState(() => normalizeCategories(NEWS_CATEGORIES));
    const [activeCategory, setActiveCategory] = useState(ALL_CATEGORY);
    const [query, setQuery] = useState("");
    const [page, setPage] = useState(1);
    const perPage = 6;

    useEffect(() => {
        let mounted = true;
        Promise.all([apiClient.getPublicNews(), apiClient.getPublicNewsCategories()])
            .then(([articles, nextCategories]) => {
                if (!mounted) return;
                const normalizedArticles = articles
                    .map(normalizeNewsItem)
                    .filter((article) => !hasBrokenEncoding(article.category))
                    .sort((a, b) => new Date(b.date) - new Date(a.date));

                setPublicArticles(normalizedArticles);
                setCategories(normalizeCategories(nextCategories.map((category) => category.name)));
            })
            .catch(() => {
                // Keep the local fallback when the backend is not running.
            });

        return () => {
            mounted = false;
        };
    }, []);

    const filteredArticles = useMemo(() => {
        const keyword = normalize(query.trim());
        return publicArticles.filter((article) => {
            const matchesCategory = activeCategory === ALL_CATEGORY || article.category === activeCategory;
            const searchable = normalize(`${article.title} ${article.summary} ${article.category}`);
            return matchesCategory && (!keyword || searchable.includes(keyword));
        });
    }, [activeCategory, publicArticles, query]);

    const totalPages = Math.max(1, Math.ceil(filteredArticles.length / perPage));
    const pagedArticles = filteredArticles.slice((page - 1) * perPage, page * perPage);
    const featured =
        publicArticles.find((article) => article.featured) ??
        publicArticles[0] ?? {
            id: "empty-news",
            title: "Chưa có tin tức được xuất bản",
            category: "Thông báo",
            date: new Date().toISOString().slice(0, 10),
            summary: "Trang tin tức sẽ hiển thị các bài viết đã được Admin xuất bản.",
            content: "Vui lòng quay lại sau khi có tin tức mới.",
            imageType: "schedule",
        };
    const newestArticles = [...publicArticles].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 4);
    const importantArticles = publicArticles.filter((article) => article.important);

    const changeCategory = (category) => {
        setActiveCategory(category);
        setPage(1);
    };

    return (
        <div className="sportify-public news-page">
            <PublicHeader />
            <main className="news-main">
                <section className="news-hero">
                    <div className="news-hero-copy">
                        <span>Tin mới từ nhà thi đấu TVU</span>
                        <h1>Tin tức &amp; Thông báo</h1>
                        <p>
                            Cập nhật thông tin mới nhất về lịch hoạt động, sự kiện và cơ sở vật chất của nhà thi đấu.
                        </p>
                        <Link className="news-primary-action" to="/san">
                            Đăng ký đặt sân
                        </Link>
                    </div>
                    <div className="news-hero-visual" aria-hidden="true">
                        <div className="news-score-card">
                            <strong>24/7</strong>
                            <span>Cập nhật lịch</span>
                        </div>
                    </div>
                </section>

                <section className="news-featured">
                    <NewsImage article={featured} />
                    <div className="news-featured-content">
                        <span className="news-category">{featured.category}</span>
                        <h2>{featured.title}</h2>
                        <p>{featured.summary}</p>
                        <div className="news-meta">
                            <span>{formatDate(featured.date)}</span>
                            <Link to={getArticlePath(featured)}>
                                Xem chi tiết
                            </Link>
                        </div>
                    </div>
                </section>

                <section className="news-workspace">
                    <div className="news-content">
                        <div className="news-toolbar">
                            <div className="news-tabs" aria-label="Bộ lọc danh mục">
                                {categories.map((category) => (
                                    <button
                                        className={category === activeCategory ? "news-tab active" : "news-tab"}
                                        key={category}
                                        type="button"
                                        onClick={() => changeCategory(category)}
                                    >
                                        {category}
                                    </button>
                                ))}
                            </div>
                            <label className="news-search">
                                <span>⌕</span>
                                <input
                                    type="search"
                                    placeholder="Tìm kiếm tin tức, thông báo..."
                                    value={query}
                                    onChange={(event) => {
                                        setQuery(event.target.value);
                                        setPage(1);
                                    }}
                                />
                            </label>
                        </div>

                        <div className="news-grid">
                            {pagedArticles.map((article) => (
                                <article className="news-card" key={article.id}>
                                    <Link to={getArticlePath(article)}>
                                        <NewsImage article={article} />
                                        <div className="news-card-body">
                                            <span className="news-category">{article.category}</span>
                                            <h3>{article.title}</h3>
                                            <p>{article.summary}</p>
                                            <div className="news-card-footer">
                                                <span>{formatDate(article.date)}</span>
                                                <em>Đọc thêm</em>
                                            </div>
                                        </div>
                                    </Link>
                                </article>
                            ))}
                        </div>

                        {filteredArticles.length === 0 && (
                            <div className="news-empty">Không tìm thấy tin tức phù hợp với từ khóa hiện tại.</div>
                        )}

                        <div className="news-pagination" aria-label="Phân trang tin tức">
                            <button type="button" disabled={page === 1} onClick={() => setPage((value) => value - 1)}>
                                Trước
                            </button>
                            {Array.from({ length: totalPages }, (_, index) => index + 1).map((number) => (
                                <button
                                    className={number === page ? "active" : ""}
                                    key={number}
                                    type="button"
                                    onClick={() => setPage(number)}
                                >
                                    {number}
                                </button>
                            ))}
                            <button
                                type="button"
                                disabled={page === totalPages}
                                onClick={() => setPage((value) => value + 1)}
                            >
                                Sau
                            </button>
                        </div>
                    </div>

                    <aside className="news-sidebar">
                        <div className="news-side-card">
                            <h3>Tin mới nhất</h3>
                            {newestArticles.map((article) => (
                                <Link key={article.id} to={getArticlePath(article)}>
                                    <strong>{article.title}</strong>
                                    <span>{formatDate(article.date)}</span>
                                </Link>
                            ))}
                        </div>
                        <div className="news-side-card important">
                            <h3>Thông báo quan trọng</h3>
                            {importantArticles.map((article) => (
                                <Link key={article.id} to={getArticlePath(article)}>
                                    {article.title}
                                </Link>
                            ))}
                        </div>
                        <div className="news-side-card">
                            <h3>Lịch sự kiện sắp tới</h3>
                            {upcomingEvents.map((event) => (
                                <span className="news-event" key={event}>
                                    {event}
                                </span>
                            ))}
                        </div>
                    </aside>
                </section>
            </main>
            <PublicFooter />
        </div>
    );
}
