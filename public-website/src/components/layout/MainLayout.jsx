import { Outlet } from "react-router-dom";
import TopBar from "./TopBar";
import Navbar from "./Navbar";
import Footer from "./Footer";

function MainLayout() {
    return (
        <>
            <TopBar />
            <Navbar />

            <main className="main-layout-content">
                <Outlet />
            </main>

            <Footer />
        </>
    );
}

export default MainLayout;