import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import Home from "./pages/Home";
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import ProductDetails from "./pages/ProductDetails";

function RouteDebugger() {
    const location = useLocation();

    console.log("Current Route:", location.pathname);

    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/cart" element={<Cart />} />
            <Route
    path="/products/:productId"
    element={<ProductDetails />}
/>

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
            <RouteDebugger />
        </BrowserRouter>
    );
}

export default App;