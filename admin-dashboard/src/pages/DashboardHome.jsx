
import {
    Layers3,
    Package,
    ShoppingCart,
    Users,
    ArrowUpRight,
    Sparkles
} from "lucide-react";
import { useEffect, useState } from "react";
import { getDashboardStats } from "../services/dashboardService";
import { useNavigate } from "react-router-dom";
import "./DashboardHome.css";

const DashboardHome = () => {
    const navigate = useNavigate();
   const [statsData, setStatsData] = useState({
    totalCategories: 0,
    totalProducts: 0,
    totalOrders: 0,
    totalCustomers: 0
});

const [statsLoading, setStatsLoading] = useState(true);

useEffect(() => {
    const fetchStats = async () => {
        try {
            const response = await getDashboardStats();

            if (response.success) {
                setStatsData(response.data);
            }
        } catch (error) {
            console.error("Dashboard Stats Error:", error);
        } finally {
            setStatsLoading(false);
        }
    };

    fetchStats();
}, []); 

const stats = [
    {
        title: "Total Categories",
        value: statsLoading ? "..." : statsData.totalCategories,
        icon: Layers3,
        path: "/admin-dashboard/categories"
    },
    {
        title: "Total Products",
        value: statsLoading ? "..." : statsData.totalProducts,
        icon: Package,
        path: "/admin-dashboard/products"
    },
    {
        title: "Total Orders",
        value: "Coming Soon",
        icon: ShoppingCart,
        path: "/admin-dashboard/orders"
    },
    {
        title: "Total Customers",
        value: statsLoading ? "..." : statsData.totalCustomers,
        icon: Users,
        path: "/admin-dashboard/customers"
    }
];

    return (
        <div className="jc-dashboard-home">

            <div className="jc-home-heading">
                <div>
                    <span className="jc-home-overline">
                        JABITA'S CHOICE / OVERVIEW
                    </span>

                    <h1>Dashboard Overview</h1>

                    <p>
                        Welcome to your store administration.
                        Everything begins with a beautiful collection.
                    </p>
                </div>
            </div>

            <div className="jc-welcome-banner">
                <div>
                    <span>YOUR STORE, YOUR CONTROL</span>

                    <h2>Elegance in Every Choice.</h2>

                    <p>
                        Organize your collections, manage your products
                        and build a beautiful shopping experience.
                    </p>
                </div>

                <Sparkles className="jc-welcome-sparkle" size={25} />
            </div>

            <div className="jc-stats-grid">

                {stats.map((stat) => {
                    const Icon = stat.icon;

                    return (
                        <button
                            type="button"
                            className="jc-stat-card"
                            key={stat.title}
                            onClick={() => navigate(stat.path)}
                            aria-label={`Go to ${stat.title}`}
                        >
                            <div className="jc-stat-icon">
                                <Icon size={22} />
                            </div>

                            <h3>{stat.value}</h3>
                            <p>{stat.title}</p>

                            <ArrowUpRight
                                className="jc-stat-arrow"
                                size={18}
                            />
                        </button>
                    );
                })}

            </div>

        </div>
    );
};

export default DashboardHome;
