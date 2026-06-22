import { useEffect, useState } from "react";
import { apiClient } from "../api/client.js";
import RoleGate from "../components/RoleGate.jsx";

const defaultForm = {
    username: "",
    password: "",
    role: "requester",
};

export default function UsersPage() {
    const [users, setUsers] = useState([]);
    const [form, setForm] = useState(defaultForm);
    const [filters, setFilters] = useState({ query: "", role: "", isActive: "" });
    const [message, setMessage] = useState("");

    const loadUsers = () => {
        const activeFilters = Object.fromEntries(
            Object.entries(filters).filter(([, value]) => value !== "")
        );
        apiClient.getUsers(activeFilters).then(setUsers).catch((err) => setMessage(err.message));
    };

    useEffect(() => {
        loadUsers();
    }, [filters]);

    const handleSubmit = async (event) => {
        event.preventDefault();
        setMessage("");
        try {
            await apiClient.createUser(form);
            setForm(defaultForm);
            setMessage("Đã tạo người dùng.");
            loadUsers();
        } catch (err) {
            setMessage(err.message);
        }
    };

    const updateRole = async (id, role) => {
        try {
            await apiClient.updateUserRole(id, { role });
            loadUsers();
        } catch (err) {
            setMessage(err.message);
        }
    };

    const updateStatus = async (id, isActive) => {
        try {
            await apiClient.updateUserStatus(id, { isActive });
            loadUsers();
        } catch (err) {
            setMessage(err.message);
        }
    };

    const deleteUser = async (id) => {
        try {
            await apiClient.deleteUser(id);
            loadUsers();
        } catch (err) {
            setMessage(err.message);
        }
    };

    return (
        <RoleGate allowed={["admin"]}>
            <section className="grid-stack">
                <div className="card">
                    <h2>Quản lý người dùng</h2>
                    <form className="form-grid" onSubmit={handleSubmit}>
                        <label>
                            Tên đăng nhập
                            <input
                                name="username"
                                value={form.username}
                                onChange={(event) =>
                                    setForm((prev) => ({ ...prev, username: event.target.value }))
                                }
                                required
                            />
                        </label>
                        <label>
                            Mật khẩu
                            <input
                                name="password"
                                type="password"
                                value={form.password}
                                onChange={(event) =>
                                    setForm((prev) => ({ ...prev, password: event.target.value }))
                                }
                                required
                            />
                        </label>
                        <label>
                            Vai trò
                            <select
                                value={form.role}
                                onChange={(event) =>
                                    setForm((prev) => ({ ...prev, role: event.target.value }))
                                }
                            >
                                <option value="admin">Quản trị viên</option>
                                <option value="manager">Cán bộ quản lý</option>
                                <option value="requester">Người đăng ký</option>
                            </select>
                        </label>
                        {message && <div className="notice">{message}</div>}
                        <button className="pill" type="submit">
                            Tạo người dùng
                        </button>
                    </form>
                </div>
                <div className="card">
                    <div className="management-head">
                        <div>
                            <h3>Tài khoản hiện có</h3>
                            <p>{users.length} tài khoản phù hợp bộ lọc</p>
                        </div>
                        <div className="management-filters">
                            <input
                                value={filters.query}
                                onChange={(event) =>
                                    setFilters((prev) => ({ ...prev, query: event.target.value }))
                                }
                                placeholder="Tìm tên đăng nhập"
                            />
                            <select
                                value={filters.role}
                                onChange={(event) => setFilters((prev) => ({ ...prev, role: event.target.value }))}
                            >
                                <option value="">Tất cả vai trò</option>
                                <option value="admin">Quản trị viên</option>
                                <option value="manager">Cán bộ quản lý</option>
                                <option value="requester">User đặt sân</option>
                            </select>
                            <select
                                value={filters.isActive}
                                onChange={(event) =>
                                    setFilters((prev) => ({ ...prev, isActive: event.target.value }))
                                }
                            >
                                <option value="">Tất cả trạng thái</option>
                                <option value="true">Đang hoạt động</option>
                                <option value="false">Đã khóa</option>
                            </select>
                        </div>
                    </div>
                    <div className="table">
                        <div className="table-row table-head">
                            <span>Người dùng</span>
                            <span>Vai trò</span>
                            <span>Thao tác</span>
                        </div>
                        {users.map((user) => (
                            <div className="table-row" key={user._id}>
                                <span>{user.username}</span>
                                <span>
                                    <select
                                        className="inline-select"
                                        value={user.role}
                                        onChange={(event) => updateRole(user._id, event.target.value)}
                                    >
                                        <option value="admin">Quản trị viên</option>
                                        <option value="manager">Cán bộ quản lý</option>
                                        <option value="requester">Người đăng ký</option>
                                    </select>
                                </span>
                                <span className="action-group">
                                    <button
                                        className="ghost"
                                        onClick={() => updateStatus(user._id, !user.isActive)}
                                    >
                                        {user.isActive ? "Vô hiệu hóa" : "Kích hoạt"}
                                    </button>
                                    <button
                                        className="ghost danger"
                                        onClick={() => deleteUser(user._id)}
                                    >
                                        Xóa
                                    </button>
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </RoleGate>
    );
}
