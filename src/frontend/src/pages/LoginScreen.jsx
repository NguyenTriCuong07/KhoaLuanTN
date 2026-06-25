import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function LoginScreen() {
    const { login, register, logout } = useAuth();
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const redirectTo = searchParams.get("redirect");
    const [accountType, setAccountType] = useState(searchParams.get("type") === "staff" ? "staff" : "user");
    const [mode, setMode] = useState("login");
    const [form, setForm] = useState({ username: "", password: "" });
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (event) => {
        setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setLoading(true);
        setError("");
        try {
            const user =
                mode === "login"
                    ? await login(form.username, form.password)
                    : await register(form.username, form.password);
            if (accountType === "user" && user.role !== "requester") {
                logout();
                setError("Tài khoản này thuộc Staff/Admin. Vui lòng chọn khu vực Staff/Admin để đăng nhập.");
                return;
            }
            if (accountType === "staff" && user.role === "requester") {
                logout();
                setError("Tài khoản User không có quyền vào khu vực quản trị.");
                return;
            }
            navigate(redirectTo || (user.role === "requester" ? "/san" : "/app"), { replace: true });
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-shell">
            <div className="login-card">
                <div className="login-header">
                    <span className="logo-mark"></span>
                    <div>
                        <h2>{mode === "login" ? "Đăng nhập tài khoản" : "Đăng ký tài khoản User"}</h2>
                        <p className="muted">
                            {accountType === "user" && redirectTo
                                ? "Vui lòng đăng nhập hoặc đăng ký để tiếp tục đặt sân."
                                : accountType === "user"
                                  ? "Dành cho người dùng đặt sân, theo dõi phiếu đặt và gửi yêu cầu."
                                  : "Dành cho nhân viên, quản lý và quản trị viên hệ thống."}
                        </p>
                    </div>
                </div>
                <div className="account-type-tabs">
                    <button
                        className={accountType === "user" ? "active" : ""}
                        type="button"
                        onClick={() => {
                            setAccountType("user");
                            setError("");
                        }}
                    >
                        User đặt sân
                    </button>
                    <button
                        className={accountType === "staff" ? "active" : ""}
                        type="button"
                        onClick={() => {
                            setAccountType("staff");
                            setMode("login");
                            setError("");
                        }}
                    >
                        Staff / Admin
                    </button>
                </div>
                <div className="auth-tabs">
                    <button
                        className={mode === "login" ? "active" : ""}
                        type="button"
                        onClick={() => {
                            setMode("login");
                            setError("");
                        }}
                    >
                        Đăng nhập
                    </button>
                    <button
                        className={mode === "register" ? "active" : ""}
                        type="button"
                        disabled={accountType === "staff"}
                        onClick={() => {
                            if (accountType === "staff") return;
                            setMode("register");
                            setError("");
                        }}
                    >
                        Đăng ký
                    </button>
                </div>
                <form onSubmit={handleSubmit} className="login-form">
                    <label>
                        Tên đăng nhập
                        <input
                            name="username"
                            value={form.username}
                            onChange={handleChange}
                            placeholder={accountType === "staff" ? "admin" : "nguyenvana"}
                            required
                        />
                    </label>
                    <label>
                        Mật khẩu
                        <input
                            type="password"
                            name="password"
                            value={form.password}
                            onChange={handleChange}
                            placeholder={accountType === "staff" ? "admin123" : "Tối thiểu 6 ký tự"}
                            required
                        />
                    </label>
                    {error && <div className="error">{error}</div>}
                    <button className="pill" disabled={loading}>
                        {loading
                            ? mode === "login"
                                ? "Đang đăng nhập..."
                                : "Đang đăng ký..."
                            : mode === "login"
                              ? "Đăng nhập"
                              : "Đăng ký và tiếp tục"}
                    </button>
                </form>
                <p className="muted">
                    {accountType === "staff"
                        ? "Tài khoản quản trị mặc định: admin / admin123."
                        : "User có thể tự đăng ký tài khoản để đặt sân."}{" "}
                    <Link to="/san">Quay lại trang sân</Link>
                </p>
            </div>
        </div>
    );
}
