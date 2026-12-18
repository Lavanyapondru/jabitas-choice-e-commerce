
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import {
    getAllPublicProducts,
    getProductImageUrl,
    getPublicProductImages,
    getPublicProductVariants,
    getPublicVariantImages
} from "../services/productService";

import { useCart } from "../context/CartContext";
import "./ProductDetails.css";

const formatPrice = (price) =>
    Number(price || 0).toLocaleString("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0
    });

function ProductDetails() {
    const { productId } = useParams();
    const { addToCart } = useCart();

    const [product, setProduct] = useState(null);
    const [variants, setVariants] = useState([]);

    // Main product images
    const [productImages, setProductImages] = useState([]);

    // Selected variant and its gallery
    const [selectedVariant, setSelectedVariant] = useState(null);
    const [variantImages, setVariantImages] = useState([]);

    // Variant previews for the related variants section
    const [variantGallery, setVariantGallery] = useState([]);

    // Main displayed image
    const [selectedImage, setSelectedImage] = useState(null);

    const [quantity, setQuantity] = useState(1);
    const [loading, setLoading] = useState(true);
    const [variantLoading, setVariantLoading] = useState(false);
    const [error, setError] = useState("");
const defaultProductImage =
    productImages.find(
        (image) => Number(image.is_primary) === 1
    ) || productImages[0];

const defaultProductImageUrl = defaultProductImage
    ? getProductImageUrl(defaultProductImage.image_path)
    : getProductImageUrl(product?.primary_image);
    // ==========================================
    // FETCH PRODUCT
    // ==========================================

    useEffect(() => {
        let mounted = true;

        const fetchProduct = async () => {
            try {
                setLoading(true);
                setError("");

                const products = await getAllPublicProducts();
                console.log(product);
                const foundProduct = products.find(
                    (item) => String(item.id) === String(productId)
                );

                if (!foundProduct) {
                    setError("Product not found.");
                    return;
                }

                const images = await getPublicProductImages(foundProduct.id);

                if (!mounted) return;

                setProduct(foundProduct);
                setProductImages(images || []);

                // Main product image is the default
                const mainImage =
                    images?.find((image) => Number(image.is_primary) === 1) ||
                    images?.[0];

                setSelectedImage(
                    mainImage
                        ? getProductImageUrl(mainImage.image_path)
                        : getProductImageUrl(foundProduct.primary_image)
                );

                // Reset variant selection when product changes
                setSelectedVariant(null);
                setVariantImages([]);
                setVariantGallery([]);
            } catch (err) {
                console.error("Product Details API Error:", err);
                if (mounted) {
                    setError("Unable to load product details.");
                }
            } finally {
                if (mounted) setLoading(false);
            }
        };

        console.log(fetchProduct);

        fetchProduct();

        return () => {
            mounted = false;
        };
    }, [productId]);

    // ==========================================
    // FETCH VARIANTS AND THEIR PREVIEW IMAGES
    // ==========================================

    useEffect(() => {
        if (!product) return;

        let mounted = true;

        const fetchVariants = async () => {
            try {
                const data = await getPublicProductVariants(product.id);

                if (!mounted) return;

               console.log("Variants API Response:", data);
                setVariants(data || []);

                // Fetch variant image previews for the related products area
                const previews = await Promise.all(
                    (data || []).map(async (variant) => {
                        try {
                            const images = await getPublicVariantImages(
                                product.id,
                                variant.id
                            );

                            const primary =
                                images?.find(
                                    (image) => Number(image.is_primary) === 1
                                ) || images?.[0];

                            return {
                                ...variant,
                                previewImage: primary
                                    ? getProductImageUrl(primary.image_path)
                                    : getProductImageUrl(product.primary_image)
                            };
                        } catch (err) {
                            console.error(
                                "Variant preview image error:",
                                variant.id,
                                err
                            );

                            return {
                                ...variant,
                                previewImage: getProductImageUrl(
                                    product.primary_image
                                )
                            };
                        }
                    })
                );

                if (mounted) {
                    setVariantGallery(previews);
                }
            } catch (err) {
                console.error("Variant API Error:", err);
            }
        };

        fetchVariants();

        return () => {
            mounted = false;
        };
    }, [product]);

    // ==========================================
    // SELECT VARIANT
    // ==========================================

    const handleSelectVariant = async (variant) => {

         console.log("Selected Variant:", variant);

    setSelectedVariant(variant);
    setQuantity(1);
    setVariantImages([]);
    setVariantLoading(true);


        setSelectedVariant(variant);
        setQuantity(1);
        setVariantImages([]);
        setVariantLoading(true);

        try {
            const images = await getPublicVariantImages(
                product.id,
                variant.id
            );

            const data = images || [];

            setVariantImages(data);

            const primary =
                data.find((image) => Number(image.is_primary) === 1) ||
                data[0];

            // Selecting a color changes the main image
            setSelectedImage(
                primary
                    ? getProductImageUrl(primary.image_path)
                    : getProductImageUrl(product.primary_image)
            );
        } catch (err) {
            console.error("Selected Variant Images Error:", err);

            setVariantImages([]);

            setSelectedImage(
                getProductImageUrl(product.primary_image)
            );
        } finally {
            setVariantLoading(false);
        }
    };

    // ==========================================
    // PRICE AND STOCK
    // ==========================================

    const salePrice = Number(
        selectedVariant?.variant_sale_price ??
        product?.sale_price ??
        0
    );

    const mrp = Number(
        selectedVariant?.variant_mrp ??
        product?.mrp ??
        0
    );

    const discount = Number(
        selectedVariant?.variant_discount_percentage ??
        product?.discount_percentage ??
        0
    );

    const stock = Number(selectedVariant?.stock_quantity ?? 0);

    const totalPrice = salePrice * quantity;

    // Display product gallery until a variant is selected
   // ==========================================
// COMBINED PRODUCT + VARIANT IMAGE GALLERY
// ==========================================

const activeGallery = selectedVariant
    ? [
        ...productImages.map((image) => ({
            ...image,
            galleryType: "original",
        })),
        ...variantImages.map((image) => ({
            ...image,
            galleryType: "variant",
        })),
    ].filter(
        (image, index, array) =>
            image.image_path &&
            array.findIndex(
                (item) => item.image_path === image.image_path
            ) === index
    )
    : productImages.map((image) => ({
        ...image,
        galleryType: "original",
    }));

    // ==========================================
    // ADD TO CART
    // ==========================================

    const handleAddToCart = () => {
        if (!selectedVariant) {
            alert("Please select a product color.");
            return;
        }

        if (stock <= 0) {
            alert("This variant is out of stock.");
            return;
        }

        if (quantity > stock) {
            alert(`Only ${stock} items are available.`);
            return;
        }

        addToCart({
            productId: product.id,
            variantId: selectedVariant.id,
            productName: product.product_title,
            variantName: selectedVariant.color_name,
            sku: selectedVariant.variant_sku,
            image: selectedImage,
            quantity,
            mrp,
            salePrice,
            discount,
            stock,
            totalPrice
        });

        alert("Product added to cart successfully!");
    };

    // ==========================================
    // LOADING / ERROR
    // ==========================================

    if (loading) {
        return (
            <div className="jc-details-message">
                Loading product details...
            </div>
        );
    }

    if (error || !product) {
        return (
            <div className="jc-details-message">
                {error || "Product not found."}

                <Link to="/products">
                    Back to Products
                </Link>
            </div>
        );
    }

    // ==========================================
    // MAIN UI
    // ==========================================

    return (
        <section className="jc-product-details-page">
            <div className="jc-product-details-container">

                <Link to="/products" className="jc-details-back">
                    ← Back to Products
                </Link>

                <div className="jc-product-details-layout">

                    {/* LEFT PRODUCT GALLERY */}
<div className="jc-details-gallery">

    <div className="jc-details-image-viewer">

        {/* LEFT THUMBNAILS */}
        <div className="jc-details-thumbnails">

            {activeGallery.slice(0, 5).map((image) => {
                const imageUrl = getProductImageUrl(
                    image.image_path
                );

                return (
                    <button
                        key={image.id}
                        type="button"
                        className={
                            selectedImage === imageUrl
                                ? "active"
                                : ""
                        }
onClick={async () => {
    if (image.variant_id) {
        const matchingVariant = variants.find(
            (variant) => Number(variant.id) === Number(image.variant_id)
        );

        if (matchingVariant) {
            await handleSelectVariant(matchingVariant);
        }
    }

    setSelectedImage(getProductImageUrl(image.image_path));
}}
                    >
                        <img
                            src={imageUrl}
                            alt="Product image"
                        />
                    </button>
                );
            })}

        </div>

        {/* LARGE MAIN IMAGE */}
        <div className="jc-details-main-image">

            {variantLoading && (
                <div className="jc-details-image-loading">
                    Loading variant images...
                </div>
            )}

            <img
                src={selectedImage || defaultProductImageUrl}
                alt={product.product_title}
            />

        </div>

    </div>

</div>

                    {/* RIGHT PRODUCT INFORMATION */}

                    <div className="jc-details-info">

                        <span className="jc-details-category">
                            {product.category_name}
                        </span>
<h1>
    {selectedVariant?.product_name || product.product_title}
</h1>

                        <div className="jc-details-price">

                            <strong>{formatPrice(salePrice)}</strong>

                            {mrp > salePrice && (
                                <del>{formatPrice(mrp)}</del>
                            )}

                            {discount > 0 && (
                                <span>
                                    {discount}% OFF
                                </span>
                            )}

                        </div>

                        <p className="jc-details-description">
                            {product.description ||
                                "Discover this beautiful piece from Jabita's Choice."}
                        </p>

                        {/* COLOR VARIANTS */}

{/* COLOR VARIANTS + SELECTED VARIANT DETAILS */}

<div className="jc-details-variants">

    <h4>
        Select Color:{" "}
        {selectedVariant?.color_name || "Choose a color"}
    </h4>

    <div className="jc-details-swatch-list">
        {variants.map((variant) => (
            <button
                key={variant.id}
                type="button"
                className={
                    selectedVariant?.id === variant.id
                        ? "jc-details-swatch active"
                        : "jc-details-swatch"
                }
                style={{
                    backgroundColor: variant.color_code || "#D4AF57",
                }}
                title={variant.color_name}
                aria-label={`Select ${variant.color_name}`}
                onClick={() => handleSelectVariant(variant)}
            />
        ))}
    </div>

{/* PRODUCT + VARIANT DETAILS */}

<div className="jc-selected-variant-details">

    <div>
        <span>SKU</span>
        <strong>
            {selectedVariant?.variant_sku || product.product_code || "N/A"}
        </strong>
    </div>

    <div>
        <span>Color</span>
        <strong>
            {selectedVariant?.color_name || "Original"}
        </strong>
    </div>

    <div>
        <span>Color Code</span>
        <strong>
            {selectedVariant?.color_code || "N/A"}
        </strong>

        {selectedVariant?.color_code && (
            <span
                className="jc-color-code-preview"
                style={{
                    backgroundColor: selectedVariant.color_code,
                }}
            />
        )}
    </div>

    <div>
        <span>Available Stock</span>
        <strong>
            {selectedVariant
                ? stock > 0
                    ? `${stock} items`
                    : "Out of Stock"
                : product.stock_quantity > 0
                    ? `${product.stock_quantity} items`
                    : "Stock information unavailable"}
        </strong>
    </div>

</div>


</div>


                        {/* VARIANT INFORMATION */}

                        {/* {selectedVariant && (
                            <div className="jc-details-variant-info">

                                <p>
                                    <strong>SKU:</strong>{" "}
                                    {selectedVariant.variant_sku || "N/A"}
                                </p>

                                <p>
                                    <strong>Color:</strong>{" "}
                                    {selectedVariant.color_name}
                                </p>

                                <p>
                                    <strong>Availability:</strong>{" "}
                                    {stock > 0
                                        ? `${stock} items available`
                                        : "Out of Stock"}
                                </p>

                            </div>
                        )} */}


{/* QUANTITY + TOTAL ROW */}
<div className="jc-details-purchase-summary">

    <div className="jc-details-quantity">
        <label>Quantity</label>

        <div className="jc-details-quantity-control">
            <button
                type="button"
                disabled={quantity <= 1}
                onClick={() =>
                    setQuantity((q) => Math.max(1, q - 1))
                }
            >
                −
            </button>

            <span>{quantity}</span>

            <button
                type="button"
                disabled={!selectedVariant || stock <= 0 || quantity >= stock}
                onClick={() =>
                    setQuantity((q) => Math.min(stock, q + 1))
                }
            >
                +
            </button>
        </div>
    </div>

    <div className="jc-details-total">
        <span>Total Amount</span>
        <strong>{formatPrice(totalPrice)}</strong>
    </div>

</div>


<button
    type="button"
    className="jc-details-add-cart"
    disabled={!selectedVariant || stock <= 0}
    onClick={handleAddToCart}
>
    <i className="bi bi-bag-plus"></i>
    Add to Cart
</button>

                        <div className="jc-details-benefits">
                            <span>◇ Elegant Collection</span>
                            <span>♧ Easy Shopping</span>
                        </div>

                    </div>

                </div>

                {/* RELATED VARIANTS BELOW MAIN PRODUCT */}

{/* 
{variantGallery.length > 0 && (
    <section className="jc-related-variants">

        <h2>Available Colors</h2>

        <p className="jc-related-subtitle">
            Explore this product in different colors
        </p>

        <div className="jc-related-variant-grid">

            {variantGallery.map((variant) => (
                <button
                    type="button"
                    key={variant.id}
                    className={
                        selectedVariant?.id === variant.id
                            ? "jc-related-variant-card active"
                            : "jc-related-variant-card"
                    }
                    onClick={() => handleSelectVariant(variant)}
                >

                    <div className="jc-related-variant-image">
                        <img
                            src={variant.previewImage}
                            alt={`${variant.color_name} saree`}
                            loading="lazy"
                        />
                    </div>

                    <div className="jc-related-variant-info">

                        <div className="jc-related-color-name">
                            <span
                                className="jc-related-color"
                                style={{
                                    backgroundColor:
                                        variant.color_code || "#D4AF57"
                                }}
                            />

                            <h3>{variant.color_name}</h3>
                        </div>

                        <strong>
                            {formatPrice(variant.variant_sale_price)}
                        </strong>

                        {Number(variant.variant_mrp) >
                            Number(variant.variant_sale_price) && (
                            <del>
                                {formatPrice(variant.variant_mrp)}
                            </del>
                        )}

                        <span className="jc-related-view-label">
                            {selectedVariant?.id === variant.id
                                ? "Selected"
                                : "View this color"}
                        </span>

                    </div>

                </button>
            ))}

        </div>

    </section>
)} */}


            </div>
        </section>
    );
}

export default ProductDetails;
