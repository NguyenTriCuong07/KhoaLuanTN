import { useAuth } from "../context/AuthContext.jsx";

export default function RoleGate({ allowed, children, fallback }) {
    const { user } = useAuth();
    if (!user || !allowed.includes(user.role)) {
        return (
            fallback || (
                <div className="card empty-state">
                    <h3>Hạn chế truy cập</h3>
                    <p className="muted">Bạn không có quyền xem khu vực này.</p>
                </div>
            )
        );
    }
    return children;
}
