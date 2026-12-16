
import { Box, Button, Typography, IconButton, Chip } from "@mui/material";

import DeleteIcon from "@mui/icons-material/Delete";

import VariantForm from "./VariantForm";

const ProductVariants = ({
    variants = [],
    onChange,
    onBack,
    onNext
}) => {
    const handleAddVariant = (newVariant) => {
        if (variants.length >= 5) return;

        const variant = {
            ...newVariant,
            id: `variant-${Date.now()}-${Math.random().toString(36).slice(2)}`
        };

        onChange([...variants, variant]);
    };

    const handleDeleteVariant = (id) => {
        const variant = variants.find((item) => item.id === id);

        variant?.images?.forEach((image) => {
            if (image.preview) {
                URL.revokeObjectURL(image.preview);
            }
        });

        onChange(variants.filter((item) => item.id !== id));
    };

    return (
        <Box>
            <Box className="jc-form-section">

                <Box className="jc-form-section-heading">
                    <Box className="jc-form-step">03</Box>

                    <Box>
                        <Typography variant="h6">
                            Product Variants
                        </Typography>

                        <Typography variant="body2" color="text.secondary">
                            Add up to 5 variants with their own colour,
                            pricing, stock and images.
                        </Typography>
                    </Box>
                </Box>

                <Box sx={{ mb: 2 }}>
                    <Chip
                        label={`${variants.length} / 5 variants added`}
                        sx={{
                            backgroundColor: "#FFF3D6",
                            color: "#641B32",
                            fontWeight: 700
                        }}
                    />
                </Box>

                {variants.map((variant, index) => (
                    <Box
                        key={variant.id}
                        sx={{
                            p: 2.5,
                            mb: 2,
                            border: "1px solid #E9DFD2",
                            borderRadius: 2,
                            backgroundColor: "#FFFCF6"
                        }}
                    >
                        {/* Variant Header */}
                        <Box
                            sx={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                gap: 2
                            }}
                        >
                            <Box
                                sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 1.5
                                }}
                            >
                                <Box
                                    sx={{
                                        width: 38,
                                        height: 38,
                                        borderRadius: 1.5,
                                        backgroundColor: variant.color_code,
                                        border: "1px solid #D9C8B8"
                                    }}
                                />

                                <Box>
                                    <Typography fontWeight={700} color="#641B32">
                                        {index + 1}. {variant.product_name}
                                    </Typography>

                                    <Typography variant="caption" color="text.secondary">
                                        SKU: {variant.variant_sku}
                                    </Typography>
                                </Box>
                            </Box>

                            <IconButton
                                onClick={() => handleDeleteVariant(variant.id)}
                                aria-label="Delete variant"
                                sx={{ color: "#A52A2A" }}
                            >
                                <DeleteIcon />
                            </IconButton>
                        </Box>

                        {/* Variant Description */}
                        {variant.description && (
                            <Typography
                                variant="body2"
                                color="text.secondary"
                                sx={{ mt: 1.5 }}
                            >
                                {variant.description}
                            </Typography>
                        )}

                        {/* Colour Information */}
                        <Box sx={{ mt: 2 }}>
                            <Typography variant="body2">
                                <strong>Colour:</strong> {variant.color_name}
                            </Typography>
                        </Box>

                        {/* Pricing and Stock */}
                        <Box
                            sx={{
                                display: "flex",
                                flexWrap: "wrap",
                                gap: 2,
                                mt: 2
                            }}
                        >
                            <Typography variant="body2">
                                MRP: ₹{Number(variant.variant_mrp).toFixed(2)}
                            </Typography>

                            <Typography variant="body2">
                                Sale: ₹{Number(variant.variant_sale_price).toFixed(2)}
                            </Typography>

                            <Typography variant="body2">
                                Discount: {variant.variant_discount_percentage}%
                            </Typography>

                            <Typography variant="body2">
                                Stock: {variant.stock_quantity}
                            </Typography>
                        </Box>

                        {/* Status and Image Count */}
                        <Box sx={{ display: "flex", gap: 1, mt: 1 }}>
                            <Chip
                                size="small"
                                label={variant.status}
                                color={variant.status === "active" ? "success" : "default"}
                            />

                            <Chip
                                size="small"
                                label={`${variant.images?.length || 0}/5 images`}
                            />
                        </Box>

                        {/* Variant Images */}
                        <Box
                            sx={{
                                display: "grid",
                                gridTemplateColumns: "repeat(auto-fill, minmax(75px, 90px))",
                                gap: 1,
                                mt: 2
                            }}
                        >
                            {variant.images?.map((image) => (
                                <Box
                                    key={image.id}
                                    component="img"
                                    src={image.preview}
                                    alt={image.name}
                                    sx={{
                                        width: "100%",
                                        height: 80,
                                        objectFit: "cover",
                                        borderRadius: 1.5,
                                        border: "1px solid #E9DFD2"
                                    }}
                                />
                            ))}
                        </Box>
                    </Box>
                ))}

                {/* Add Variant Form */}
                {variants.length < 5 ? (
                    <VariantForm onSave={handleAddVariant} />
                ) : (
                    <Box
                        sx={{
                            p: 2,
                            textAlign: "center",
                            backgroundColor: "#FFF9EF",
                            borderRadius: 2
                        }}
                    >
                        <Typography color="#641B32" fontWeight={600}>
                            Maximum of 5 variants reached.
                        </Typography>
                    </Box>
                )}

                {/* Navigation */}
                <Box
                    sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        mt: 4
                    }}
                >
                    <Button variant="outlined" onClick={onBack}>
                        Back
                    </Button>

                    <Button
                        variant="contained"
                        disabled={variants.length === 0}
                        onClick={onNext}
                        sx={{
                            backgroundColor: "#641B32",
                            "&:hover": {
                                backgroundColor: "#8E2945"
                            }
                        }}
                    >
                        Next: Review
                    </Button>
                </Box>

            </Box>
        </Box>
    );
};

export default ProductVariants;
