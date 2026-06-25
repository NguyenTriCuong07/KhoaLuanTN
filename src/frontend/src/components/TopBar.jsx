import { useAuth } from "../context/AuthContext.jsx";
import ThemeToggle from "./ThemeToggle.jsx";

export default function TopBar() {
    const { user, logout } = useAuth();

    return (
        <header className="topbar">
            <button className="menu-button" aria-label="Mở menu">
                ☰
            </button>
            <h1 className="page-title">Administation</h1>
            <div className="topbar-user">
                <span>Chào! {user?.username || "adminsportify"}</span>
                <ThemeToggle />
                <button className="logout-link" onClick={logout}>
                    Đăng xuất ▾
                </button>
            </div>
        </header>
    );
}
