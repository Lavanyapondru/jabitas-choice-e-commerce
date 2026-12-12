
import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

import {
    LayoutDashboard,
    Layers3,
    Package,
    ShoppingCart,
    Users,
    ChartNoAxesCombined,
    Settings,
    LogOut,
    Menu,
    Search,
    Bell,
    ChevronRight,
    Crown,
    Sparkles
} from "lucide-react";

import "./Dashboard.css";
import jcLogo from "../assets/jc logo.avif";

const Dashboard = () => {
    const { admin, logout } = useAuth();
    const navigate = useNavigate();

    const [sidebarOpen, setSidebarOpen] = useState(true);

    const menuItems = [
        {
            name: "Dashboard",
            path: "/admin-dashboard",
            icon: LayoutDashboard,
            end: true
        },
        {
            name: "Product Categories",
            path: "/admin-dashboard/categories",
            icon: Layers3
        },
        {
            name: "Products",
            path: "/admin-dashboard/products",
            icon: Package
        },
        {
            name: "Orders",
            path: "/admin-dashboard/orders",
            icon: ShoppingCart
        },
        {
            name: "Customers",
            path: "/admin-dashboard/customers",
            icon: Users
        },
        {
            name: "Reports",
            path: "/admin-dashboard/reports",
            icon: ChartNoAxesCombined
        },
        {
            name: "Settings",
            path: "/admin-dashboard/settings",
            icon: Settings
        }
    ];

    const handleLogout = () => {
        logout();
        navigate("/login", { replace: true });
    };

    return (
        <div className="jc-admin-layout">

            {/* SIDEBAR */}
            <aside
                className={`jc-sidebar ${
                    sidebarOpen ? "" : "jc-sidebar-collapsed"
                }`}
            >
<div className="jc-brand">
    {/* <div className="jc-brand-logo">
        <img src={jcLogo} alt="Jabita's Choice Logo" />
    </div> */}
    <div className="jc-brand-logo">
    <span>JC</span>
</div>

    <div className="jc-brand-info">
        <h2>Jabita's Choice</h2>
        <span>ADMINISTRATION</span>
    </div>
</div>

                <div className="jc-menu-label">
                    {sidebarOpen && "MAIN MENU"}
                </div>

                <nav className="jc-sidebar-navigation">

                    {menuItems.map((item) => {
                        const Icon = item.icon;

                        return (
                            <NavLink
                                key={item.name}
                                to={item.path}
                                end={item.end}
                                title={!sidebarOpen ? item.name : ""}
                                className={({ isActive }) =>
                                    `jc-nav-link ${
                                        isActive ? "active" : ""
                                    }`
                                }
                            >
                                <Icon size={19} strokeWidth={1.8} />

                                {sidebarOpen && (
                                    <>
                                        <span>{item.name}</span>
                                        <ChevronRight
                                            className="jc-nav-arrow"
                                            size={15}
                                        />
                                    </>
                                )}
                            </NavLink>
                        );
                    })}

                </nav>

                <div className="jc-sidebar-bottom">

                    <div className="jc-sidebar-decoration">
                        {sidebarOpen && (
                            <>
                                <Sparkles size={17} />
                                <span>Elegance in Every Choice</span>
                            </>
                        )}
                    </div>

                    <button
                        className="jc-logout-button"
                        onClick={handleLogout}
                    >
                        <LogOut size={19} />
                        {sidebarOpen && <span>Logout</span>}
                    </button>

                </div>

            </aside>

            {/* MAIN AREA */}
            <main className="jc-main-area">

                {/* TOPBAR */}
                <header className="jc-topbar">

                    <div className="jc-topbar-left">

                        <button
                            className="jc-menu-toggle"
                            onClick={() =>
                                setSidebarOpen(!sidebarOpen)
                            }
                            aria-label="Toggle sidebar"
                        >
                            <Menu size={22} />
                        </button>

                        <div className="jc-breadcrumb">
                            <span>JABITA'S CHOICE</span>
                            <ChevronRight size={14} />
                            <strong>ADMIN PANEL</strong>
                        </div>

                    </div>

                    <div className="jc-topbar-right">

                        <div className="jc-search-box">
                            <Search size={17} />
                            <input
                                type="text"
                                placeholder="Search..."
                            />
                        </div>

                        <button
                            className="jc-notification-button"
                            aria-label="Notifications"
                        >
                            <Bell size={20} />
                            <span className="jc-notification-dot" />
                        </button>

                        <div className="jc-admin-profile">

                            <div className="jc-admin-avatar">
                                {admin?.name?.charAt(0)?.toUpperCase() || "A"}
                            </div>

                            <div className="jc-admin-details">
                                <strong>
                                    {admin?.name || "Admin"}
                                </strong>
                                <span>Administrator</span>
                            </div>

                        </div>

                    </div>

                </header>

                {/* PAGE CONTENT */}
                <section className="jc-page-content">
                    <Outlet />
                </section>

            </main>

        </div>
    );
};

export default Dashboard;
