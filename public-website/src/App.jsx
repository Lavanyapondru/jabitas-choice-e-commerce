
import {
    BrowserRouter,
    Routes,
    Route,
    useLocation
} from "react-router-dom";

import Home from "./pages/Home";
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import ProductDetails from "./pages/ProductDetails";
import About from "./pages/About";
import Contact from "./pages/Contact";
import ReturnExchangePolicy from "./pages/ReturnExchangePolicy";
import ShippingPolicy from "./pages/ShippingPolicy";
import ScrollToTop from "./components/layout/ScrollToTop";
import RefundPolicy from "./pages/RefundPolicy";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfService from "./pages/TermsOfService";
import Customization from "./pages/Customization";

import MainLayout from "./components/layout/MainLayout";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function RouteDebugger() {
    const location = useLocation();

    console.log("Current Route:", location.pathname);

    return (
        <Routes>
            <Route element={<MainLayout />}>
                <Route path="/" element={<Home />} />
                <Route path="/products" element={<Products />} />
                <Route path="/cart" element={<Cart />} />

                <Route
                    path="/products/:productId"
                    element={<ProductDetails />}
                />

                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />

                <Route
                    path="/customization"
                    element={<Customization />}
                />

                <Route
                    path="/return-exchange-policy"
                    element={<ReturnExchangePolicy />}
                />

                <Route
                    path="/shipping-policy"
                    element={<ShippingPolicy />}
                />

                <Route
                    path="/refund-policy"
                    element={<RefundPolicy />}
                />

                <Route
                    path="/privacy-policy"
                    element={<PrivacyPolicy />}
                />

                <Route
                    path="/terms-of-service"
                    element={<TermsOfService />}
                />
            </Route>

            <Route
                path="*"
                element={
                    <div style={{ padding: "40px" }}>
                        <h2>Route Not Found</h2>
                        <p>Current URL: {location.pathname}</p>
                    </div>
                }
            />
        </Routes>
    );
}

function App() {
    console.log("Jabita's Choice App Loaded");

    return (
        <BrowserRouter>
            <ScrollToTop />

            <ToastContainer
                position="top-right"
                autoClose={2500}
                hideProgressBar={false}
                newestOnTop
                closeOnClick
                pauseOnHover
                theme="light"
            />

            <RouteDebugger />
        </BrowserRouter>
    );
}

export default App;
