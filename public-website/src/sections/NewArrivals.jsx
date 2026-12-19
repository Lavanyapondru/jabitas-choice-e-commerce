import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { getNewArrivalProducts } from "../services/productService";
import ProductCard from "../components/ProductCard";
import "./NewArrivals.css";

const NewArrivals = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const navigate = useNavigate();

    useEffect(() => {
        const fetchNewArrivals = async () => {
            try {
                // Fetch latest 4 active products marked as New Arrivals
                const data = await getNewArrivalProducts();

                // Store API response in state
                setProducts(data);
            } catch (err) {
                console.error("New Arrivals API Error:", err);
                setError(
                    "Unable to load new arrivals. Please try again later."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchNewArrivals();
    }, []);

    // Loading State
    if (loading) {
        return (
            <section className="jc-new-arrivals">
                <div className="jc-new-arrivals-loading">
                    Loading new arrivals...
                </div>
            </section>
        );
    }

    // Error State
    if (error) {
        return (
            <section className="jc-new-arrivals">
                <div className="jc-new-arrivals-error">
                    {error}
                </div>
            </section>
        );
    }

    // Empty State
    if (!products.length) return null;

    return (
        <section className="jc-new-arrivals">
            <div className="jc-new-arrivals-container">

                {/* Section Heading */}
                <div className="jc-new-arrivals-heading">
                    <span className="jc-new-arrivals-subtitle">
                        JUST ARRIVED
                    </span>

                    <h2>New Arrivals</h2>

                    <div className="jc-new-arrivals-divider">
                        <span></span>
                        <span className="jc-new-arrivals-diamond">
                            ◆
                        </span>
                        <span></span>
                    </div>

                    <p>
                        Discover our latest collections, thoughtfully
                        curated to bring elegance to every occasion.
                    </p>
                </div>

              
{/* New Arrival Product Cards */}
<div className="jc-new-arrivals-grid">
    {products.map((product) => (
        <ProductCard
            key={product.id}
            product={product}
            onQuickView={(product) =>
                navigate(`/products/${product.id}`)
            }
        />
    ))}
</div>

                {/* View All Products */}
                <div className="jc-new-arrivals-footer">
                    <Link
                        to="/products?sort=newest"
                        className="jc-new-arrivals-view-all"
                    >
                        View All New Arrivals
                        <span>→</span>
                    </Link>
                </div>

            </div>
        </section>
    );
};

export default NewArrivals;
