import { Link } from "react-router-dom";

const socialLinks = {
    tiktok: "https://www.tiktok.com/@travinhuniversity?lang=vi-VN",
    facebook: "https://www.facebook.com/TraVinhUniversity.TVU?locale=vi_VN",
    instagram: "https://www.instagram.com/daihoctravinh_tvu/",
};

function TikTokIcon() {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M15.9 3.6c.4 2.2 1.7 3.6 3.8 3.9v3.2c-1.4 0-2.6-.4-3.7-1.1v5.2c0 3-2.2 5.2-5.3 5.2-2.9 0-5.1-2-5.1-4.8 0-3 2.4-5 5.6-4.8v3.3c-1.4-.3-2.4.3-2.4 1.5 0 1 .8 1.7 1.8 1.7 1.2 0 2-.8 2-2.2V3.6h3.3Z" />
        </svg>
    );
}

function FacebookIcon() {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M15.1 8.3h-2V7c0-.6.4-.8.8-.8h1.1V3.9L13 3.8c-2.2 0-3.5 1.3-3.5 3.6v.9H7.4V11h2.1v9h3.6v-9h1.8l.2-2.7Z" />
        </svg>
    );
}

function InstagramIcon() {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M7.8 3.5h8.4c2.4 0 4.3 1.9 4.3 4.3v8.4c0 2.4-1.9 4.3-4.3 4.3H7.8c-2.4 0-4.3-1.9-4.3-4.3V7.8c0-2.4 1.9-4.3 4.3-4.3Zm0 2A2.3 2.3 0 0 0 5.5 7.8v8.4a2.3 2.3 0 0 0 2.3 2.3h8.4a2.3 2.3 0 0 0 2.3-2.3V7.8a2.3 2.3 0 0 0-2.3-2.3H7.8Zm4.2 3.1a3.4 3.4 0 1 1 0 6.8 3.4 3.4 0 0 1 0-6.8Zm0 2a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8Zm4.2-2.4a1 1 0 1 1 0 2.1 1 1 0 0 1 0-2.1Z" />
        </svg>
    );
}

function SocialLink({ className, href, label, children }) {
    return (
        <a className={className} href={href} target="_blank" rel="noreferrer" aria-label={label}>
            {children}
        </a>
    );
}

export default function PublicFooter() {
    return (
        <footer className="sportify-footer">
            <div className="footer-inner">
                <section>
                    <h3>TVU Sportify - Giải pháp sân thể thao</h3>
                    <p>Nền tảng đa năng cho đặt sân, duyệt lịch, quản lý bảo trì và báo cáo doanh thu.</p>
                    <div className="social-row">
                        <SocialLink className="tiktok-social" href={socialLinks.tiktok} label="TikTok Đại học Trà Vinh">
                            <TikTokIcon />
                        </SocialLink>
                        <SocialLink className="facebook-social" href={socialLinks.facebook} label="Facebook Đại học Trà Vinh">
                            <FacebookIcon />
                        </SocialLink>
                        <SocialLink className="instagram-social" href={socialLinks.instagram} label="Instagram Đại học Trà Vinh">
                            <InstagramIcon />
                        </SocialLink>
                    </div>
                </section>
                <section>
                    <h3>Chính sách và điều kiện</h3>
                    <Link to="/san">› Chính sách đặt sân</Link>
                    <Link to="/san">› Quy định sử dụng sân</Link>
                </section>
                <section>
                    <h3>Liên hệ nhanh</h3>
                    <Link to="/lien-he">› Liên hệ</Link>
                    <Link to="/login?type=staff">› Đăng nhập quản trị</Link>
                </section>
                <section>
                    <h3>Thông tin liên hệ</h3>
                    <p>TVU Sportify<br />126 Nguyễn Thiện Thành, P. Hòa Thuận, Vĩnh Long</p>
                    <p>0294 3855 246</p>
                    <p>daihoctravinh_ad@tvu.edu.vn</p>
                </section>
            </div>
            <div className="footer-bottom">
                Bản quyền © 2026 TVU Sportify. Hệ thống demo khóa luận tốt nghiệp.
            </div>
        </footer>
    );
}
