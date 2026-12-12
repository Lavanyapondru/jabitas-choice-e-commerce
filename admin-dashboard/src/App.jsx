
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import { AuthProvider, useAuth } from "./context/AuthContext";

import Login from "./pages/auth/Login";
import Dashboard from "./pages/Dashboard";
import DashboardHome from "./pages/DashboardHome";
import ProtectedRoute from "./routes/ProtectedRoute";
import ProductCategories from "./pages/categories/ProductCategories";
import ComingSoon from "./pages/ComingSoon";

const LoginRoute = () => {
    const { admin, loading } = useAuth();

    if (loading) return <p>Loading...</p>;

    return admin ? <Navigate to="/admin-dashboard" replace /> : <Login />;
};

function App() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <Routes>
                    <Route path="/login" element={<LoginRoute />} />

                    <Route element={<ProtectedRoute />}>
                        <Route path="/admin-dashboard" element={<Dashboard />}>
                            <Route index element={<DashboardHome />} />
                            <Route path="categories" element={<ProductCategories />} />
                            <Route path="products" element={<ComingSoon title="Products Management" description="Manage your product catalogue, images, pricing and inventory." />} />
<Route path="orders" element={<ComingSoon title="Orders Management" description="Manage customer orders, payments, shipping and order status." />} />
<Route path="customers" element={<ComingSoon title="Customer Management" description="Manage customer profiles, contact details and shopping activity." />} />
<Route path="reports" element={<ComingSoon title="Reports & Analytics" description="Explore store performance, sales reports and business analytics." />} />
<Route path="settings" element={<ComingSoon title="Store Settings" description="Manage your store information, preferences and administration settings." />} />
                            {/* Category route will be added next */}
                        </Route>
                    </Route>

                    <Route path="/" element={<Navigate to="/admin-dashboard" replace />} />
                    <Route path="*" element={<Navigate to="/admin-dashboard" replace />} />
                    
                </Routes>
            </AuthProvider>
        </BrowserRouter>
    );
}

export default App;
