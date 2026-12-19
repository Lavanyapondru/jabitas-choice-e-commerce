
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import {
    getBestSellerProducts,
    getProductImageUrl
} from "../services/productService";
import "./BestSellers.css";
import ProductCard from "../components/ProductCard";

const formatPrice = (price) =>
    Number(price || 0).toLocaleString("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
    });

const BestSellers = () => {
const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [quantity, setQuantity] = useState(1);

const navigate = useNavigate();

useEffect(() => {
    const fetchBestSellers = async () => {
        try {
            const data = await getBestSellerProducts();

            setProducts(data);
        } catch (err) {
            console.error("Best Sellers API Error:", err);

            setError("Unable to load products. Please try again later.");
        } finally {
            setLoading(false);
        }
    };

    fetchBestSellers();
}, []);

    // Close modal using Escape key
    useEffect(() => {
        const handleEscape = (event) => {
            if (event.key === "Escape") {
                setSelectedProduct(null);
            }
        };

        window.addEventListener("keydown", handleEscape);

        return () => {
            window.removeEventListener("keydown", handleEscape);
        };
    }, []);

    const openQuickView = (product) => {
        setSelectedProduct(product);
        setQuantity(1);
    };

    const closeQuickView = () => {
        setSelectedProduct(null);
    };

    const handleAddToCart = (product) => {
        // Cart functionality will be connected in the cart module.
        console.log("Add to cart:", product.id, "Quantity:", quantity);
    };

    const handleBuyNow = (product) => {
        // Checkout functionality will be connected later.
        console.log("Buy Now:", product.id, "Quantity:", quantity);
    };

    if (loading) {
        return (
            <section className="jc-bestsellers">
                <div className="jc-bs-loading">
                    Loading our best sellers...
                </div>
            </section>
        );
    }

    if (error) {
        return (
            <section className="jc-bestsellers">
                <div className="jc-bs-error">{error}</div>
            </section>
        );
    }

    if (!products.length) return null;

    return (
        <>
            <section className="jc-bestsellers">
                <div className="jc-bs-container">

                    <div className="jc-bs-heading">
                        <span className="jc-bs-subtitle">
                            HANDPICKED FOR YOU
                        </span>

                        <h2>Our Best Sellers</h2>

                        <div className="jc-bs-divider">
                            <span></span>
                            <span className="jc-bs-diamond">◆</span>
                            <span></span>
                        </div>

                        <p>
                            Discover the pieces our customers love the most.
                        </p>
                    </div>
<div className="jc-bs-grid">
    {products.slice(0, 4).map((product) => (
        <ProductCard
            key={product.id}
            product={product}
            onQuickView={(product) =>
                navigate(`/products/${product.id}`)
            }
            onAddToCart={handleAddToCart}
        />
    ))}
</div>

<div className="jc-bs-footer">
    <button
        className="jc-bs-view-all"
        type="button"
        onClick={() => {
            window.location.href = "/products";
        }}
    >
        View All Products →
    </button>
</div>
                </div>
            </section>

            {/* Product Quick View Modal */}
            {selectedProduct && (
                <div
                    className="jc-quickview-overlay"
                    onClick={closeQuickView}
                >
                    <div
                        className="jc-quickview-modal"
                        role="dialog"
                        aria-modal="true"
                        aria-label="Product details"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <div className="jc-quickview-header">
                            <h2>{selectedProduct.product_title}</h2>

                            <button
                                type="button"
                                className="jc-quickview-close"
                                onClick={closeQuickView}
                                aria-label="Close product details"
                            >
                                ×
                            </button>
                        </div>

                        <div className="jc-quickview-content">
                            <div className="jc-quickview-image-box">
                                <img
                                    src={getProductImageUrl(selectedProduct.primary_image)}
                                    alt={selectedProduct.product_title}
                                />
                            </div>

                            <div className="jc-quickview-details">
                                <span className="jc-quickview-category">
                                    {selectedProduct.category_name}
                                </span>

                                <div className="jc-quickview-rating">
                                    <span>★★★★★</span>
                                    <small>Customer Favourite</small>
                                </div>

                                <h1>{selectedProduct.product_title}</h1>

                                <div className="jc-quickview-price-box">
                                    <strong>
                                        {formatPrice(selectedProduct.sale_price)}
                                    </strong>

                                    {Number(selectedProduct.mrp) >
                                        Number(selectedProduct.sale_price) && (
                                        <del>
                                            {formatPrice(selectedProduct.mrp)}
                                        </del>
                                    )}

                                    {Number(selectedProduct.discount_percentage) > 0 && (
                                        <span className="jc-quickview-offer">
                                            {Math.round(
                                                Number(selectedProduct.discount_percentage)
                                            )}% OFF
                                        </span>
                                    )}
                                </div>

                                <p className="jc-quickview-description">
                                    {selectedProduct.description ||
                                        "Discover this beautiful piece from Jabita’s Choice, carefully selected for elegance and style."}
                                </p>

                                <div className="jc-quickview-size">
                                    <label>SIZE</label>
                                    <div className="jc-size-option">
                                        Free Size
                                    </div>
                                    <small>Selected: Free Size</small>
                                </div>

                                <div className="jc-quickview-quantity">
                                    <label>QUANTITY</label>

                                    <div className="jc-quantity-control">
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setQuantity((q) => Math.max(1, q - 1))
                                            }
                                        >
                                            −
                                        </button>

                                        <span>{quantity}</span>

                                        <button
                                            type="button"
                                            onClick={() =>
                                                setQuantity((q) => q + 1)
                                            }
                                        >
                                            +
                                        </button>
                                    </div>
                                </div>

                                <div className="jc-quickview-actions">
<button
    type="button"
    className="jc-quickview-add"
    onClick={() => handleAddToCart(selectedProduct)}
>
    <i className="bi bi-bag-plus"></i> Add to Cart
</button>

                                    <button
                                        type="button"
                                        className="jc-quickview-wishlist"
                                        aria-label="Add to wishlist"
                                        onClick={() =>
                                            console.log(
                                                "Wishlist product:",
                                                selectedProduct.id
                                            )
                                        }
                                    >
                                        ♡
                                    </button>
                                </div>

                                <button
                                    type="button"
                                    className="jc-quickview-buy"
                                    onClick={() => handleBuyNow(selectedProduct)}
                                >
                                    ✦ Buy Now
                                </button>

                                <div className="jc-quickview-benefits">
                                    <span>♧ Easy Shopping</span>
                                    <span>◇ Elegant Collection</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default BestSellers;
