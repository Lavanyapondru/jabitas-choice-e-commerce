
import {
    Box,
    Typography,
    Button,
    Chip,
    Divider,
    Alert
} from "@mui/material";

import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import ImageOutlinedIcon from "@mui/icons-material/Image";

const ProductReview = ({
    productData = {},
    mainImages = [],
    variants = [],
    onBack,
    onEditInformation,
    onEditVariants,
    onSave,
    saving = false
}) => {
    const labels = [
        { key: "is_bestseller", label: "Bestseller" },
        { key: "is_featured", label: "Featured Product" },
        { key: "is_new_arrival", label: "New Arrival" },
        { key: "is_buy_one_get_one", label: "Buy One Get One" }
    ];

    const hasProductInformation =
        Boolean(productData.product_title?.trim()) &&
        Boolean(productData.product_code?.trim()) &&
        Boolean(productData.category_id);

    const hasMainImages = mainImages.length > 0;
    const hasVariants = variants.length > 0;

    const canSave =
        hasProductInformation &&
        hasMainImages &&
        hasVariants &&
        variants.every(
            (variant) =>
                variant.images?.length > 0 &&
                variant.variant_sku &&
                Number(variant.variant_mrp) > 0 &&
                Number(variant.variant_sale_price) > 0
        );

    return (
        <Box className="jc-form-section jc-product-review">

            {/* Header */}
            <Box className="jc-form-section-heading">
                <Box className="jc-form-step">04</Box>

                <Box>
                    <Typography variant="h6">
                        Review Your Product
                    </Typography>

                    <Typography variant="body2" color="text.secondary">
                        Check all product information, images and variants before saving.
                    </Typography>
                </Box>
            </Box>

            {!canSave && (
                <Alert severity="warning" sx={{ mb: 3 }}>
                    Complete all required product information, upload at least
                    one main image and add at least one complete variant with images.
                </Alert>
            )}

            {/* Product Information */}
            <Box className="jc-review-section">
                <Box className="jc-review-heading">
                    <Typography variant="h6">
                        Product Information
                    </Typography>

                    <Button
                        size="small"
                        startIcon={<EditOutlinedIcon />}
                        onClick={onEditInformation}
                    >
                        Edit
                    </Button>
                </Box>

                <Divider sx={{ mb: 2 }} />

                <Box className="jc-review-details">
                    <Box>
                        <Typography variant="caption">Product Title</Typography>
                        <Typography fontWeight={600}>
                            {productData.product_title || "Not provided"}
                        </Typography>
                    </Box>

                    <Box>
                        <Typography variant="caption">Product Code</Typography>
                        <Typography fontWeight={600}>
                            {productData.product_code || "Not provided"}
                        </Typography>
                    </Box>

                    <Box>
                        <Typography variant="caption">Category ID</Typography>
                        <Typography fontWeight={600}>
                            {productData.category_id || "Not selected"}
                        </Typography>
                    </Box>

                    <Box>
                        <Typography variant="caption">Product Status</Typography>
                        <Chip
                            size="small"
                            label={productData.status || "Draft"}
                            color={productData.status === "active" ? "success" : "default"}
                        />
                    </Box>
                </Box>

                <Typography variant="body2" sx={{ mt: 2 }}>
                    <strong>Description:</strong>{" "}
                    {productData.description || "No description provided."}
                </Typography>

                <Box className="jc-review-labels">
                    {labels.map((item) => (
                        productData[item.key] && (
                            <Chip
                                key={item.key}
                                label={item.label}
                                size="small"
                                sx={{
                                    backgroundColor: "#FFF0CE",
                                    color: "#641B32",
                                    fontWeight: 600
                                }}
                            />
                        )
                    ))}
                </Box>
            </Box>

            {/* Main Images */}
            <Box className="jc-review-section">
                <Typography variant="h6">
                    Main Product Images ({mainImages.length}/5)
                </Typography>

                <Divider sx={{ my: 2 }} />

                {mainImages.length === 0 ? (
                    <Typography color="text.secondary">
                        No main product images uploaded.
                    </Typography>
                ) : (
                    <Box className="jc-review-images">
                        {mainImages.map((image) => (
                            <Box
                                key={image.id}
                                component="img"
                                src={image.preview}
                                alt={image.name}
                            />
                        ))}
                    </Box>
                )}
            </Box>

            {/* Variants */}
            <Box className="jc-review-section">
                <Box className="jc-review-heading">
                    <Typography variant="h6">
                        Product Variants ({variants.length}/5)
                    </Typography>

                    <Button
                        size="small"
                        startIcon={<EditOutlinedIcon />}
                        onClick={onEditVariants}
                    >
                        Edit
                    </Button>
                </Box>

                <Divider sx={{ mb: 2 }} />

                {variants.length === 0 ? (
                    <Typography color="text.secondary">
                        No variants added.
                    </Typography>
                ) : (
                    variants.map((variant, index) => (
                        <Box className="jc-review-variant" key={variant.id}>
                            <Box className="jc-review-variant-header">
                                <Box
                                    sx={{
                                        width: 35,
                                        height: 35,
                                        borderRadius: 1,
                                        backgroundColor: variant.color_code,
                                        border: "1px solid #D9C8B8"
                                    }}
                                />

                                <Box sx={{ flex: 1 }}>
                                    <Typography fontWeight={700}>
                                        {index + 1}. {variant.color_name}
                                    </Typography>

                                    <Typography variant="caption" color="text.secondary">
                                        SKU: {variant.variant_sku}
                                    </Typography>
                                </Box>

                                <Chip
                                    size="small"
                                    label={variant.status}
                                    color={variant.status === "active" ? "success" : "default"}
                                />
                            </Box>

                            <Box className="jc-review-details">
                                <Box>
                                    <Typography variant="caption">MRP</Typography>
                                    <Typography fontWeight={600}>
                                        ₹{Number(variant.variant_mrp).toFixed(2)}
                                    </Typography>
                                </Box>

                                <Box>
                                    <Typography variant="caption">Sale Price</Typography>
                                    <Typography fontWeight={600}>
                                        ₹{Number(variant.variant_sale_price).toFixed(2)}
                                    </Typography>
                                </Box>

                                <Box>
                                    <Typography variant="caption">Discount</Typography>
                                    <Typography fontWeight={600}>
                                        {variant.variant_discount_percentage}%
                                    </Typography>
                                </Box>

                                <Box>
                                    <Typography variant="caption">Stock</Typography>
                                    <Typography fontWeight={600}>
                                        {variant.stock_quantity}
                                    </Typography>
                                </Box>
                            </Box>

                            <Typography
                                variant="body2"
                                fontWeight={600}
                                sx={{ mt: 2, mb: 1 }}
                            >
                                Variant Images ({variant.images?.length || 0}/5)
                            </Typography>

                            {variant.images?.length ? (
                                <Box className="jc-review-images">
                                    {variant.images.map((image) => (
                                        <Box
                                            key={image.id}
                                            component="img"
                                            src={image.preview}
                                            alt={image.name}
                                        />
                                    ))}
                                </Box>
                            ) : (
                                <Alert severity="warning">
                                    No images added for this variant.
                                </Alert>
                            )}
                        </Box>
                    ))
                )}
            </Box>

            {/* Navigation */}
            <Box className="jc-review-actions">
                <Button variant="outlined" onClick={onBack}>
                    Back
                </Button>

<Button
  variant="contained"
  onClick={onSave}
  disabled={saving}
  sx={{
    background: "linear-gradient(135deg, #641B32, #8E2945)",
    color: "#FFF9EF",
    "&:hover": {
      background: "linear-gradient(135deg, #451022, #641B32)",
    },
  }}
>
  {saving ? "Saving..." : "Save Product"}
</Button>
            </Box>

        </Box>
    );
};

export default ProductReview;
