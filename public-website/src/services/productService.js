
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000/api";

// ==========================================
// GET ALL ACTIVE PUBLIC PRODUCTS
// ==========================================

export const getAllPublicProducts = async () => {
    const response = await fetch(`${API_URL}/public/products`);

    if (!response.ok) {
        throw new Error("Unable to load products.");
    }

    const result = await response.json();

    return result.data || [];
};

// ==========================================
// GET BESTSELLER PRODUCTS
// ==========================================

export const getBestSellerProducts = async () => {
    const response = await fetch(
        `${API_URL}/public/products/best-sellers`
    );

    if (!response.ok) {
        throw new Error("Unable to load bestseller products.");
    }

    const result = await response.json();

    return result.data || [];
};

// ==========================================
// GET PRODUCT DETAILS
// ==========================================

export const getProductDetails = async (productId) => {
    const response = await fetch(
        `${API_URL}/products/${productId}`
    );

    if (!response.ok) {
        throw new Error("Unable to load product details.");
    }

    const result = await response.json();

    return result.data;
};

// ==========================================
// IMAGE URL HELPER
// ==========================================

export const getProductImageUrl = (imagePath) => {
    if (!imagePath) {
        return "/images/product-placeholder.png";
    }

    if (/^https?:\/\//i.test(imagePath)) {
        return imagePath;
    }

    const serverUrl = API_URL.replace(/\/api\/?$/, "");

    return `${serverUrl}/uploads/${imagePath.replace(/^\/+/, "")}`;
};



/* ==========================================
   GET PUBLIC PRODUCT VARIANTS
========================================== */

export const getPublicProductVariants = async (productId) => {
    const response = await fetch(
        `${API_URL}/public/products/${productId}/variants`
    );

    if (!response.ok) {
        throw new Error("Unable to load product variants.");
    }

    const result = await response.json();

    return result.data || [];
};

/* ==========================================
   GET PUBLIC VARIANT IMAGES
========================================== */

export const getPublicVariantImages = async (productId, variantId) => {
    const response = await fetch(
        `${API_URL}/public/products/${productId}/variants/${variantId}/images`
    );

    if (!response.ok) {
        throw new Error("Unable to load variant images.");
    }

    const result = await response.json();

    return result.data || [];
};


// ==========================================
// GET PUBLIC PRODUCT RELATED IMAGES
// ==========================================

// ==========================================
// GET MAIN PRODUCT GALLERY IMAGES
// ==========================================

export const getPublicProductImages = async (productId) => {
    const response = await fetch(
        `${API_URL}/public/products/${productId}/images`
    );

    if (!response.ok) {
        throw new Error("Unable to load product images.");
    }

    const result = await response.json();

    return result.data || [];
};

// GET NEW ARRIVAL PRODUCTS
export const getNewArrivalProducts = async () => {
    const response = await fetch(
        `${API_URL}/public/products/new-arrivals`
    );

    if (!response.ok) {
        throw new Error("Unable to load new arrival products.");
    }

    const result = await response.json();

    return result.data || [];
};
