export default function NavBar() {
    return (
        <header className="nav">
            <div className="logo">
                <span className="logo-mark"></span>
                <span>Nhà thi đấu TVU</span>
            </div>
            <nav className="nav-links">
                <a href="#modules">Phân hệ</a>
                <a href="#workflow">Quy trình</a>
                <a href="#insights">Thống kê</a>
                <button className="ghost">Bắt đầu</button>
            </nav>
        </header>
    );
}
