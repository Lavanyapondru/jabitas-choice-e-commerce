
import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";import {
    getProductImageUrl,
    getPublicProductVariants,
    getPublicVariantImages,
} from "../services/productService";
import { useCart } from "../context/CartContext";
import { toast } from "react-toastify";


import "./ProductCard.css";

const formatPrice = (price) =>
    Number(price || 0).toLocaleString("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
    });

const getResponseData = (response) =>
    response?.data?.data ?? response?.data ?? response ?? [];

function ProductCard({ product, onQuickView, onAddToCart }) {
    const [variants, setVariants] = useState([]);
    const [selectedVariant, setSelectedVariant] = useState(null);

    const [variantImages, setVariantImages] = useState([]);
    const [selectedImage, setSelectedImage] = useState("");

    const [variantsLoading, setVariantsLoading] = useState(false);
    
    const [imagesLoading, setImagesLoading] = useState(false);

const navigate = useNavigate();
const { addToCart } = useCart();
const handleProductClick = () => {
    navigate(`/products/${product.id}`);
};
    // Fetch product variants
    useEffect(() => {
        let isMounted = true;

        const fetchVariants = async () => {
            try {
                setVariantsLoading(true);

                const response = await getPublicProductVariants(product.id);
                const data = getResponseData(response);

                if (!isMounted) return;

                const variantList = Array.isArray(data) ? data : [];

                setVariants(variantList);

                // Original product details are shown initially.
                setSelectedVariant(null);
            } catch (error) {
                console.error("Error fetching product variants:", error);
            } finally {
                if (isMounted) {
                    setVariantsLoading(false);
                }
            }
        };

        if (product?.id) {
            fetchVariants();
        }

        return () => {
            isMounted = false;
        };
    }, [product?.id]);

    // Fetch images for selected variant
    useEffect(() => {
        let isMounted = true;

        const fetchVariantImages = async () => {
            if (!selectedVariant?.id) {
                setVariantImages([]);
                setSelectedImage(
                    product?.primary_image
                        ? getProductImageUrl(product.primary_image)
                        : ""
                );
                return;
            }

            try {
                setImagesLoading(true);

                const response = await getPublicVariantImages(
                    product.id,
                    selectedVariant.id
                );

                const data = getResponseData(response);

                if (!isMounted) return;

                const images = Array.isArray(data) ? data : [];

                setVariantImages(images);

                const primaryImage =
                    images.find((image) => image.is_primary) || images[0];

                setSelectedImage(
                    primaryImage?.image_path
                        ? getProductImageUrl(primaryImage.image_path)
                        : product?.primary_image
                            ? getProductImageUrl(product.primary_image)
                            : ""
                );
            } catch (error) {
                console.error("Error fetching variant images:", error);

                if (isMounted) {
                    setVariantImages([]);
                    setSelectedImage(
                        product?.primary_image
                            ? getProductImageUrl(product.primary_image)
                            : ""
                    );
                }
            } finally {
                if (isMounted) {
                    setImagesLoading(false);
                }
            }
        };

        fetchVariantImages();

        return () => {
            isMounted = false;
        };
    }, [product?.id, product?.primary_image, selectedVariant?.id]);

const [isWishlisted, setIsWishlisted] = useState(() => {
    const wishlist = JSON.parse(
        localStorage.getItem("jc_wishlist") || "[]"
    );

    return wishlist.some((item) => item.productId === product.id);
});

    // Dynamic product details based on selected variant
    const currentTitle =
        selectedVariant?.product_name || product?.product_title;

    const currentSalePrice = Number(
        selectedVariant?.variant_sale_price ??
        product?.sale_price ??
        0
    );

    const currentMrp = Number(
        selectedVariant?.variant_mrp ??
        product?.mrp ??
        0
    );

    const currentDiscount = Number(
        selectedVariant?.variant_discount_percentage ??
        product?.discount_percentage ??
        0
    );
const currentStock = Number(
    selectedVariant?.stock_quantity ?? 0
);
    const currentSku =
        selectedVariant?.variant_sku || product?.product_code || "";

    const currentColor =
        selectedVariant?.color_name || "Original";

    const mainImage =
        selectedImage ||
        (product?.primary_image
            ? getProductImageUrl(product.primary_image)
            : "");

const isOutOfStock = false;

    const handleSelectVariant = (variant) => {
        setSelectedVariant(variant);
        setSelectedImage("");
        setVariantImages([]);
    };

    const handleQuickView = () => {
        if (onQuickView) {
            onQuickView(product, selectedVariant);
        }
    };

 const handleAddToCart = (e) => {
    e.stopPropagation();



    const cartItem = {
        productId: product.id,
        variantId: selectedVariant?.id || null,
        productName: currentTitle,
        variantName: selectedVariant?.color_name || "Original",
        sku: selectedVariant?.variant_sku || product.product_code,
        image: mainImage,
        quantity: 1,
        mrp: currentMrp,
        salePrice: currentSalePrice,
        discount: currentDiscount,
        stock: currentStock,
        totalPrice: currentSalePrice
    };

    addToCart(cartItem);

    toast.success("Product added to cart successfully!", {
    position: "top-right",
    autoClose: 2500,
});
};

    return (
        <article className="jc-product-card">

            {/* PRODUCT IMAGE */}
            <div className="jc-product-card-image">

                {mainImage ? (
<img
    src={mainImage}
    alt={currentTitle}
    className="jc-product-main-image"
    loading="lazy"
    onClick={handleProductClick}
/>
                ) : (
                    <div className="jc-product-image-placeholder">
                        <span>No Image Available</span>
                    </div>
                )}

                {/* Discount Badge */}
                {currentDiscount > 0 && (
                    <span className="jc-product-discount-badge">
                        {Math.round(currentDiscount)}% OFF
                    </span>
                )}

                {/* Variant image loading indicator */}
                {imagesLoading && (
                    <div className="jc-product-image-loading">
                        Updating Image...
                    </div>
                )}

                {/* Image Action Buttons */}
                <div className="jc-product-image-actions">
             
<button
    type="button"
    className={`jc-product-image-action jc-wishlist-btn ${
        isWishlisted ? "wishlisted" : ""
    }`}
    title={isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
    aria-label={isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
    onClick={() => {
        const wishlist = JSON.parse(
            localStorage.getItem("jc_wishlist") || "[]"
        );

        const exists = wishlist.some(
            (item) => item.productId === product.id
        );

        let updatedWishlist;

        if (exists) {
            updatedWishlist = wishlist.filter(
                (item) => item.productId !== product.id
            );
        } else {
            updatedWishlist = [
                ...wishlist,
                {
                    productId: product.id,
                    productName: currentTitle,
                    image: product.primary_image,
                    price: currentSalePrice,
                    variantId: selectedVariant?.id || null,
                    addedAt: new Date().toISOString(),
                },
            ];
        }

        localStorage.setItem(
            "jc_wishlist",
            JSON.stringify(updatedWishlist)
        );

        setIsWishlisted(!exists);
    }}
>
    <svg
        viewBox="0 0 24 24"
        width="20"
        height="20"
        fill={isWishlisted ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
    >
        <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
    </svg>
</button>


                    <button
                        type="button"
                        className="jc-product-image-action"
                        title="View Product"
                        aria-label="View Product"
                        onClick={handleQuickView}
                    >
                        <svg
                            viewBox="0 0 24 24"
                            width="20"
                            height="20"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.7"
                        >
                            <path d="M7 3H3v4M17 3h4v4M3 17v4h4M21 17v4h-4" />
                            <circle cx="12" cy="12" r="5" />
                        </svg>
                    </button>
                </div>

                {/* Image Thumbnails */}
                {variantImages.length > 1 && (
                    <div className="jc-product-image-thumbnails">
                        {variantImages.slice(0, 4).map((image) => {
                            const imageUrl = getProductImageUrl(
                                image.image_path
                            );

                            return (
                                <button
                                    type="button"
                                    key={image.id}
                                    className={`jc-product-thumbnail ${
                                        selectedImage === imageUrl
                                            ? "active"
                                            : ""
                                    }`}
                                    onClick={() =>
                                        setSelectedImage(imageUrl)
                                    }
                                    aria-label="Select product image"
                                >
                                    <img
                                        src={imageUrl}
                                        alt={currentTitle}
                                    />
                                </button>
                            );
                        })}
                    </div>
                )}
            </div>


{/* PRODUCT INFORMATION */}
<div className="jc-product-card-body">

    {/* CATEGORY + TITLE */}
    <div className="jc-product-category">
        {product?.category_name || "Organza Collection"}
    </div>

    <h3
        className="jc-product-title"
        onClick={handleProductClick}
    >
        {currentTitle}
    </h3>

    {/* RATING */}
    {/* <div className="jc-product-rating">
        <span className="jc-product-stars">★★★★★</span>
        <span className="jc-product-rating-label">
            Customer Favourite
        </span>
    </div> */}

    {/* PRICE IN ONE ROW */}
    <div className="jc-product-price-row">



        {/* {currentDiscount > 0 && (
            <span className="jc-product-saving">
                Save {Math.round(currentDiscount)}%
            </span>
        )} */}
    </div>

    {/* VARIANTS + SKU / STOCK */}
    <div className="jc-product-variant-stock-row">

        <div className="jc-product-variant-block">

            <span className="jc-product-colors-heading">
                Available Colors
            </span>

            <div className="jc-product-color-swatches">
                {variants.map((variant) => (
                    <button
                        type="button"
                        key={variant.id}
                        title={variant.color_name}
                        aria-label={`Select ${variant.color_name}`}
                        className={`jc-product-color-swatch ${
                            selectedVariant?.id === variant.id
                                ? "active"
                                : ""
                        }`}
                        style={{
                            "--swatch-color":
                                variant.color_code || "#D4AF57",
                        }}
                        onClick={() => handleSelectVariant(variant)}
                    >
                        <span />
                    </button>
                ))}
            </div>

            {/* <span className="jc-product-selected-color">
                {currentColor}
            </span> */}
        </div>

                <div className="jc-product-price-group">
            <span className="jc-product-sale-price">
                {formatPrice(currentSalePrice)}
            </span>

            {currentMrp > currentSalePrice && (
                <span className="jc-product-mrp">
                    {formatPrice(currentMrp)}
                </span>
            )}
        </div>
{/* 
        <div className="jc-product-stock-info">
            <div>
                <span>SKU</span>
                <strong>{currentSku || "N/A"}</strong>
            </div>

            <div>
                <span>Stock</span>
                <strong
                    className={
                        isOutOfStock
                            ? "out-of-stock"
                            : "in-stock"
                    }
                >
{currentStock} available
                </strong>
            </div>
        </div> */}
    </div>

    {/* BUTTONS */}
    <div className="jc-product-card-actions">

<button
    type="button"
    className="jc-product-buy-btn"
    onClick={(e) => {
        e.stopPropagation();

        if (isOutOfStock) {
            alert("This product is out of stock.");
            return;
        }

        addToCart({
            productId: product.id,
            variantId: selectedVariant?.id || null,
            productName: currentTitle,
            variantName: selectedVariant?.color_name || "Original",
            sku: selectedVariant?.variant_sku || product.product_code,
            image: mainImage,
            quantity: 1,
            mrp: currentMrp,
            salePrice: currentSalePrice,
            discount: currentDiscount,
            stock: currentStock,
            totalPrice: currentSalePrice
        });

        navigate("/cart");
    }}
>
    Buy Now
</button>
<button
    type="button"
    className="jc-product-cart-btn"
    onClick={handleAddToCart}
>
    Add to Cart
</button>

    </div>
</div>
</article>

      
    );
}

export default ProductCard;
