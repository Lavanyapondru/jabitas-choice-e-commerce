
import { useEffect, useMemo, useState } from "react";
import {
    Alert,
    Box,
    Button,
    Chip,
    CircularProgress,
    Typography
} from "@mui/material";

import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import ImageOutlinedIcon from "@mui/icons-material/ImageOutlined";

import MainProductGallery from "./MainProductGallery";
import ProductVariantCard from "./ProductVariantCard";

import { getProductById } from "../../../services/productService";
import { getProductVariants } from "../../../services/productVariantService";
import {
    getProductImages,
    getVariantImages
} from "../../../services/productImageService";

import "./ProductView.css";

const API_BASE_URL =
    import.meta.env.VITE_API_URL || "http://localhost:4000/api";

const SERVER_ORIGIN = API_BASE_URL.replace(/\/api\/?$/, "");

const unwrap = (response) => {
    let value = response?.data ?? response;

    // Support common { success, data: {...} } API response shapes.
    if (
        value &&
        !Array.isArray(value) &&
        value.data &&
        typeof value.data === "object"
    ) {
        value = value.data;
    }

    return value;
};

const extractList = (response, property) => {
    const value = unwrap(response);

    if (Array.isArray(value)) return value;
    if (property && Array.isArray(value?.[property])) {
        return value[property];
    }
    if (Array.isArray(value?.data)) return value.data;

    return [];
};

const getImageUrl = (image) => {
    const imagePath =
        image?.image_path ||
        image?.image_url ||
        image?.path ||
        image?.url;

    if (!imagePath) return "";

    if (/^https?:\/\//i.test(imagePath)) {
        return imagePath;
    }

    const cleanPath = imagePath.replace(/^\/+/, "");

    const finalPath = cleanPath.startsWith("uploads/")
        ? cleanPath
        : `uploads/${cleanPath}`;

    return `${SERVER_ORIGIN}/${finalPath}`;
};
const prepareImages = (images) =>
    images
        .map((image) => ({
            ...image,
            url: getImageUrl(image)
        }))
        .filter((image) => image.url)
        .sort(
            (a, b) =>
                Number(b.is_primary) - Number(a.is_primary)
        );

const formatPrice = (value) =>
    `₹${Number(value || 0).toLocaleString("en-IN", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    })}`;

const ProductView = ({
    productId,
    initialProduct = null,
    onBack
}) => {
    const [product, setProduct] = useState(initialProduct);
    const [mainImages, setMainImages] = useState([]);
    const [variants, setVariants] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let cancelled = false;

        const loadProduct = async () => {
            if (!productId) {
                setError("Product ID is missing.");
                setLoading(false);
                return;
            }

            try {
                setLoading(true);
                setError("");

                const [
                    productResponse,
                    mainImagesResponse,
                    variantsResponse
                ] = await Promise.all([
                    getProductById(productId),
                    getProductImages(productId),
                    getProductVariants(productId)
                ]);

                const productData = unwrap(productResponse);
                const mainImageList = extractList(
                    mainImagesResponse,
                    "images"
                );
                const variantList = extractList(
                    variantsResponse,
                    "variants"
                );

                console.log(variantList);

                const variantResults = await Promise.all(
                    variantList.map(async (variant) => {
                        const imageResponse = await getVariantImages(
                            productId,
                            variant.id
                        );

                        return {
                            ...variant,
                            images: prepareImages(
                                extractList(imageResponse, "images")
                            )
                        };
                    })
                );

                if (cancelled) return;

                setProduct(productData);
                setMainImages(prepareImages(mainImageList));
                setVariants(variantResults);

            } catch (err) {
                console.error("Product view loading error:", err);

                if (!cancelled) {
                    setError(
                        err?.response?.data?.message ||
                        "Unable to load product details. Please try again."
                    );
                }
            } finally {
                if (!cancelled) setLoading(false);
            }
        };

        loadProduct();

        return () => {
            cancelled = true;
        };
    }, [productId]);

    const totalImages = useMemo(
        () =>
            mainImages.length +
            variants.reduce(
                (total, variant) =>
                    total + (variant.images?.length || 0),
                0
            ),
        [mainImages, variants]
    );

    if (loading) {
        return (
            <Box className="jc-product-view-loading">
                <CircularProgress />
                <Typography>Loading product details...</Typography>
            </Box>
        );
    }

    if (error || !product) {
        return (
            <Box className="jc-product-view-page">
                <Alert severity="error">
                    {error || "Product not found."}
                </Alert>
                <Button onClick={onBack} startIcon={<ArrowBackIcon />}>
                    Back to Products
                </Button>
            </Box>
        );
    }

    const discount = Number(
        product.discount_percentage || 0
    );

    return (
        <Box className="jc-product-view-page">

            {/* Breadcrumb */}
            <Box className="jc-product-view-toolbar">
                <Box className="jc-product-breadcrumb">
                    <span>JABITA'S CHOICE</span>
                    <span>/</span>
                    <span>ADMIN</span>
                    <span>/</span>
                    <span>PRODUCTS</span>
                    <span>/</span>
                    <strong>PRODUCT VIEW</strong>
                </Box>

                <Button
                    variant="outlined"
                    startIcon={<ArrowBackIcon />}
                    onClick={onBack}
                    className="jc-back-products-btn"
                >
                    Back to Products
                </Button>
            </Box>

            <Box className="jc-product-view-card">

                {/* Main product section */}
                <Box className="jc-product-main-section">

                    <MainProductGallery
                        images={mainImages}
                        productTitle={product.product_title}
                    />

                    <Box className="jc-product-main-info">

                        <Typography className="jc-product-view-title">
                            {product.product_title}
                        </Typography>

                        <Typography className="jc-product-view-code">
                            Product Code: {product.product_code}
                        </Typography>

                        <Box className="jc-product-category">
                            <span>Category</span>
                            <strong>
                                {product.category_name ||
                                    product.category_title ||
                                    "—"}
                            </strong>
                        </Box>

                        <Box className="jc-product-price-summary">

                            <Box className="jc-product-price-box">
                                <span>MRP</span>
                                <strong>{formatPrice(product.mrp)}</strong>
                            </Box>

                            <Box className="jc-product-price-box">
                                <span>Discount</span>
                                <strong>{discount.toFixed(2)}%</strong>
                            </Box>

                            <Box className="jc-product-price-box sale">
                                <span>Sale Price</span>
                                <strong>
                                    {formatPrice(product.sale_price)}
                                </strong>
                            </Box>

                        </Box>

                        <Box className="jc-product-summary-counts">

                            <Box>
                                <Inventory2OutlinedIcon />
                                <strong>{variants.length}</strong>
                                <span>Variants</span>
                            </Box>

                            <Box>
                                <ImageOutlinedIcon />
                                <strong>{totalImages}</strong>
                                <span>Images</span>
                            </Box>

                        </Box>

                        <Box className="jc-product-status">
                            <span>Status</span>
                            <Chip
                                size="small"
                                label={product.status || "Active"}
                                color={
                                    product.status === "active"
                                        ? "success"
                                        : "default"
                                }
                            />
                        </Box>

                    </Box>
                </Box>

                {/* Variant section */}
                <Box className="jc-product-variants-section">

                    <Box className="jc-product-variants-heading">
                        <Typography variant="h5">
                            Product Variants
                        </Typography>

                        <Chip
                            label={`${variants.length} Variants`}
                            className="jc-variants-count-chip"
                        />
                    </Box>

                    {variants.length > 0 ? (
                        <Box className="jc-product-variants-list">
                            {variants.map((variant) => (
                                <ProductVariantCard
                                    key={variant.id}
                                    variant={variant}
                                />
                            ))}
                        </Box>
                    ) : (
                        <Alert severity="info">
                            No variants have been added to this product.
                        </Alert>
                    )}

                </Box>

            </Box>
        </Box>
    );
};

export default ProductView;
