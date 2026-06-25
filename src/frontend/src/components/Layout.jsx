import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar.jsx";
import TopBar from "./TopBar.jsx";

export default function Layout() {
    return (
        <div className="app-shell">
            <Sidebar />
            <div className="content-shell">
                <TopBar />
                <div className="page-content">
                    <Outlet />
                </div>
            </div>
        </div>
    );
}
