
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    getAllPublicProducts,
    getProductImageUrl,
    getPublicProductVariants,
    getPublicVariantImages,
    getPublicProductImages
} from "../services/productService";
import ProductCard from "../components/ProductCard";
import { useCart } from "../context/CartContext";

// import "./BestSellers.css";

import "./Products.css";

const formatPrice = (price) =>
    Number(price || 0).toLocaleString("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
    });

function Products() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Quick View Modal
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [quantity, setQuantity] = useState(1);
    const [variants, setVariants] = useState([]);
const [selectedVariant, setSelectedVariant] = useState(null);
const [allVariantGallery, setAllVariantGallery] = useState([]);
const [variantImages, setVariantImages] = useState([]);
const [variantLoading, setVariantLoading] = useState(false);
const [variantError, setVariantError] = useState("");
const [preferredVariant, setPreferredVariant] = useState(null);
const [activeGalleryImage, setActiveGalleryImage] = useState("");   
const [showOriginalProduct, setShowOriginalProduct] = useState(false);
const [productImages, setProductImages] = useState([]);

const navigate = useNavigate();
const { addToCart } = useCart();

    
const currentSalePrice = Number(
    selectedVariant?.variant_sale_price ??
    selectedProduct?.sale_price ??
    0
);

const currentMrp = Number(
    selectedVariant?.variant_mrp ??
    selectedProduct?.mrp ??
    0
);

const currentDiscount = Number(
    selectedVariant?.variant_discount_percentage ??
    selectedProduct?.discount_percentage ??
    0
);

const currentStock = Number(
    selectedVariant?.stock_quantity ?? 0
);

const totalPrice = currentSalePrice * quantity;
const totalMrp = currentMrp * quantity;

// ==========================================
// QUICK VIEW GALLERY IMAGE DATA
// ==========================================

const originalGalleryImages = [
    {
        id: `original-main-${selectedProduct?.id}`,
        image_path: selectedProduct?.primary_image,
        image_type: "original",
        is_primary: true,
    },
    ...productImages,
].filter(
    (image, index, array) =>
        image.image_path &&
        array.findIndex(
            (item) => item.image_path === image.image_path
        ) === index
);

const selectedVariantGallery = variantImages
    .filter((image) => image.image_path)
    .sort((a, b) => {
        if (a.is_primary && !b.is_primary) return -1;
        if (!a.is_primary && b.is_primary) return 1;
        return (a.display_order || 0) - (b.display_order || 0);
    });

const currentGalleryImages = selectedVariant
    ? [
        originalGalleryImages[0],
        ...selectedVariantGallery,
    ].filter(Boolean)
    : originalGalleryImages;

const defaultGalleryImage = selectedVariant
    ? getProductImageUrl(
        selectedVariantGallery[0]?.image_path ||
        selectedProduct?.primary_image
    )
    : getProductImageUrl(selectedProduct?.primary_image);

const mainImage = currentGalleryImages.some(
    (image) => getProductImageUrl(image.image_path) === activeGalleryImage
)
    ? activeGalleryImage
    : defaultGalleryImage;


//     const selectedVariantImage = variantImages[0];

// const mainImage = selectedVariantImage
//     ? getProductImageUrl(selectedVariantImage.image_path)
//     : getProductImageUrl(selectedProduct?.primary_image);
    // Fetch All Products
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const data = await getAllPublicProducts();
                setProducts(data);
            } catch (err) {
                console.error("Products API Error:", err);
                setError("Unable to load products. Please try again.");
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    // FETCH VARIANTS FOR SELECTED PRODUCT
useEffect(() => {
    if (!selectedProduct) {
        setVariants([]);
        setSelectedVariant(null);
        setVariantImages([]);
        return;
    }

    const fetchVariants = async () => {
        try {
            setVariantLoading(true);
            setVariantError("");

            const data = await getPublicProductVariants(
                selectedProduct.id
            );

            setVariants(data);

            // Automatically select first available variant
const matchingVariant = data.find(
    (variant) => variant.id === preferredVariant?.id
);

setSelectedVariant(
    showOriginalProduct
        ? null
        : matchingVariant || (data.length > 0 ? data[0] : null)
);
        } catch (error) {
            console.error("Variant API Error:", error);
            setVariantError("Unable to load product variants.");
        } finally {
            setVariantLoading(false);
        }
    };

    fetchVariants();
}, [selectedProduct, preferredVariant, showOriginalProduct]);

// ==========================================
// FETCH MAIN PRODUCT GALLERY IMAGES
// ==========================================

useEffect(() => {
    if (!selectedProduct) {
        setProductImages([]);
        return;
    }

    let isMounted = true;

    const fetchProductImages = async () => {
        try {
            const images = await getPublicProductImages(
                selectedProduct.id
            );

            if (isMounted) {
                setProductImages(images || []);

                // Main product image remains the initial large image
                setActiveGalleryImage(
                    getProductImageUrl(selectedProduct.primary_image)
                );
            }
        } catch (error) {
            console.error("Product Gallery API Error:", error);

            if (isMounted) {
                setProductImages([]);
                setActiveGalleryImage(
                    getProductImageUrl(selectedProduct.primary_image)
                );
            }
        }
    };

    fetchProductImages();

    return () => {
        isMounted = false;
    };
}, [selectedProduct]);
// ==========================================
// FETCH IMAGES FOR SELECTED VARIANT
// ==========================================

useEffect(() => {
    if (!selectedProduct || !selectedVariant) {
        setVariantImages([]);
        return;
    }

    let isMounted = true;

    const fetchVariantImages = async () => {
        try {
            const images = await getPublicVariantImages(
                selectedProduct.id,
                selectedVariant.id
            );

            if (isMounted) {
                setVariantImages(images || []);
            }
        } catch (error) {
            console.error("Variant Images API Error:", error);

            if (isMounted) {
                setVariantImages([]);
            }
        }
    };

    fetchVariantImages();

    return () => {
        isMounted = false;
    };
}, [selectedProduct, selectedVariant]);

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

    // ==========================================
// FETCH IMAGE GALLERY FOR ALL VARIANTS
// ==========================================

useEffect(() => {
    if (!selectedProduct || variants.length === 0) {
        setAllVariantGallery([]);
        return;
    }

    let isMounted = true;

    const fetchAllVariantGallery = async () => {
        try {
            const galleryData = await Promise.all(
                variants.map(async (variant) => {
                    const images = await getPublicVariantImages(
                        selectedProduct.id,
                        variant.id
                    );

                    const sortedImages = (images || [])
                        .filter((image) => image.image_path)
                        .sort((a, b) => {
                            if (a.is_primary && !b.is_primary) return -1;
                            if (!a.is_primary && b.is_primary) return 1;

                            return (
                                (a.display_order || 0) -
                                (b.display_order || 0)
                            );
                        });

                    return {
                        ...variant,
                        images: sortedImages,
                        previewImage:
                            sortedImages[0]?.image_path ||
                            selectedProduct.primary_image,
                    };
                })
            );

            if (isMounted) {
                setAllVariantGallery(galleryData);
            }
        } catch (error) {
            console.error("All Variant Gallery Error:", error);

            if (isMounted) {
                setAllVariantGallery([]);
            }
        }
    };

    fetchAllVariantGallery();

    return () => {
        isMounted = false;
    };
}, [selectedProduct, variants]);

    // Open Quick View
const openQuickView = (product) => {
    navigate(`/products/${product.id}`);
};

    // Close Quick View
    const closeQuickView = () => {
        setSelectedProduct(null);
    };
const handleAddToCart = (product) => {
    if (!selectedVariant) {
        alert("Please select a product variant.");
        return;
    }

    if (currentStock <= 0) {
        alert("This variant is currently out of stock.");
        return;
    }

    if (quantity > currentStock) {
        alert(`Only ${currentStock} items are available.`);
        return;
    }

    const cartItem = {
        productId: product.id,
        variantId: selectedVariant.id,
        productName: product.product_title,
        variantName: selectedVariant.color_name,
sku: selectedVariant.variant_sku,
        image: mainImage,
        quantity,
        mrp: currentMrp,
        salePrice: currentSalePrice,
        discount: currentDiscount,
        stock: currentStock,
        totalPrice: currentSalePrice * quantity
    };

    addToCart(cartItem);

    alert("Product added to cart successfully!");
};
    // Buy Now
    const handleBuyNow = (product) => {
        console.log(
            "Buy Now:",
            product.id,
            "Quantity:",
            quantity
        );

        // Checkout functionality will be connected later.
    };

    // Loading
    if (loading) {
        return (
            <div className="jc-products-message">
                Loading products...
            </div>
        );
    }

    // Error
    if (error) {
        return (
            <div className="jc-products-message">
                {error}
            </div>
        );
    }

    return (
        <>
            <section className="jc-products-page">
                <div className="jc-products-container">

                    <div className="jc-products-back">
            <Link to="/" className="jc-back-home-btn">
                ← Back to Home
            </Link>
        </div>


                    {/* PAGE HEADING */}
                    <div className="jc-products-heading">
                        <span>EXPLORE OUR COLLECTION</span>

                        <h1>All Products</h1>

                        <p>
                            Discover your favourite styles from Jabita's Choice.
                        </p>
                    </div>

                    {/* ALL PRODUCTS GRID */}
<div className="jc-products-grid">
    {products.map((product) => (
        <ProductCard
            key={product.id}
            product={product}
            onQuickView={openQuickView}
            onAddToCart={handleAddToCart}
        />
    ))}
</div>
                </div>
            </section>

            
          
        </>
    );
}

export default Products;
