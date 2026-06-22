import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { apiClient } from "../api/client.js";
import PublicFooter from "../components/PublicFooter.jsx";
import { loadNewsItems, normalizeNewsItem } from "../data/newsStore.js";
import { PublicHeader } from "./PublicCourtsPage.jsx";

function formatDate(date) {
    return new Intl.DateTimeFormat("vi-VN", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
    }).format(new Date(date));
}

function NewsImage({ article, className = "news-detail-hero-image" }) {
    if (article?.imageUrl) {
        return <img className={`${className} uploaded`} src={article.imageUrl} alt={article.title || "Ảnh tin tức"} />;
    }

    return <div className={`${className} news-image news-image-${article?.imageType || "schedule"}`} />;
}

function splitContent(content) {
    return String(content || "")
        .split(/\n{2,}/)
        .map((paragraph) => paragraph.trim())
        .filter(Boolean);
}

export default function NewsDetailPage() {
    const { identifier } = useParams();
    const [article, setArticle] = useState(null);
    const [relatedArticles, setRelatedArticles] = useState([]);
    const [status, setStatus] = useState("loading");

    const fallbackArticle = useMemo(() => {
        return loadNewsItems()
            .map(normalizeNewsItem)
            .find((item) => item.slug === identifier || item.id === identifier);
    }, [identifier]);

    useEffect(() => {
        let mounted = true;
        setStatus("loading");

        apiClient
            .getPublicNewsArticle(identifier)
            .then((data) => {
                if (!mounted) return;
                setArticle(normalizeNewsItem(data));
                setStatus("ready");
            })
            .catch(() => {
                if (!mounted) return;
                if (fallbackArticle) {
                    setArticle(fallbackArticle);
                    setStatus("ready");
                } else {
                    setStatus("not-found");
                }
            });

        apiClient
            .getPublicNews()
            .then((items) => {
                if (!mounted) return;
                setRelatedArticles(
                    items
                        .map(normalizeNewsItem)
                        .filter((item) => item.slug !== identifier && item.id !== identifier)
                        .slice(0, 3)
                );
            })
            .catch(() => {
                if (!mounted) return;
                setRelatedArticles(
                    loadNewsItems()
                        .map(normalizeNewsItem)
                        .filter((item) => item.slug !== identifier && item.id !== identifier && item.status === "published")
                        .slice(0, 3)
                );
            });

        return () => {
            mounted = false;
        };
    }, [fallbackArticle, identifier]);

    if (status === "loading") {
        return (
            <div className="sportify-public news-page">
                <PublicHeader />
                <main className="news-detail-main">
                    <div className="news-detail-loading">Đang tải bài viết...</div>
                </main>
                <PublicFooter />
            </div>
        );
    }

    if (status === "not-found" || !article) {
        return (
            <div className="sportify-public news-page">
                <PublicHeader />
                <main className="news-detail-main">
                    <section className="news-detail-empty">
                        <h1>Không tìm thấy bài viết</h1>
                        <p>Bài viết có thể đã bị ẩn hoặc đường dẫn không còn hợp lệ.</p>
                        <Link to="/tin-tuc">Quay lại tin tức</Link>
                    </section>
                </main>
                <PublicFooter />
            </div>
        );
    }

    const paragraphs = splitContent(article.content);

    return (
        <div className="sportify-public news-page">
            <PublicHeader />
            <main className="news-detail-main">
                <Link className="news-detail-back" to="/tin-tuc">
                    Trở về tin tức
                </Link>

                <article className="news-detail-article">
                    <header className="news-detail-header">
                        <span className="news-category">{article.category}</span>
                        <h1>{article.title}</h1>
                        <div className="news-detail-meta">
                            <span>{formatDate(article.date)}</span>
                            {article.featured && <em>Tin nổi bật</em>}
                            {article.important && <em>Quan trọng</em>}
                        </div>
                        <p>{article.summary}</p>
                    </header>

                    <NewsImage article={article} />

                    <div className="news-detail-body">
                        {paragraphs.length > 0 ? paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>) : <p>{article.summary}</p>}
                    </div>
                </article>

                {relatedArticles.length > 0 && (
                    <section className="news-detail-related">
                        <h2>Tin tức khác</h2>
                        <div>
                            {relatedArticles.map((item) => (
                                <Link key={item.id} to={`/tin-tuc/${encodeURIComponent(item.slug || item.id)}`}>
                                    <strong>{item.title}</strong>
                                    <span>{formatDate(item.date)}</span>
                                </Link>
                            ))}
                        </div>
                    </section>
                )}
            </main>
            <PublicFooter />
        </div>
    );
}
