
import { useState } from "react";
import { Box, Chip, Typography } from "@mui/material";

const formatPrice = (value) =>
    `₹${Number(value || 0).toLocaleString("en-IN", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    })}`;

const ProductVariantCard = ({ variant }) => {
    const images = variant.images || [];
    const [activeIndex, setActiveIndex] = useState(0);

    const activeImage = images[activeIndex];
    console.log("variants" +JSON.stringify(variant));

    return (
        <Box className="jc-product-variant-card">

            <Box className="jc-variant-gallery">
                {activeImage ? (
                    <img
                        className="jc-variant-main-image"
                        src={activeImage.url}
                        alt={variant.color_name || "Variant"}
                    />
                ) : (
                    <Box className="jc-variant-image-empty">
                        No image available
                    </Box>
                )}

                <Box className="jc-variant-thumbnails">
                    {images.map((image, index) => (
                        <button
                            type="button"
                            key={image.id ?? `${image.url}-${index}`}
                            className={`jc-variant-thumbnail ${
                                activeIndex === index ? "active" : ""
                            }`}
                            onClick={() => setActiveIndex(index)}
                            aria-label={`View ${variant.color_name} image ${index + 1}`}
                        >
                            <img src={image.url} alt="" />
                        </button>
                    ))}
                </Box>
            </Box>

            <Box className="jc-variant-divider" />

            <Box className="jc-variant-details">

                <Box className="jc-variant-heading">
                    <Box className="jc-variant-name-wrap">
                        <Box
                            className="jc-variant-color"
                            sx={{
                                backgroundColor:
                                    variant.color_code || "#E9DFD2"
                            }}
                        />

                        <Typography className="jc-variant-name">
                            { variant.product_name}
                        </Typography>
                    </Box>

                    <Box className="jc-variant-status">
                        <Chip
                            size="small"
                            label={variant.status || "Active"}
                            color={
                                variant.status === "active"
                                    ? "success"
                                    : "default"
                            }
                        />

                        <Typography variant="body2">
                            {images.length} Images
                        </Typography>
                    </Box>
                </Box>

                <Typography className="jc-variant-sku">
                    Saree Code (SKU): {variant.variant_sku || "—"}
                </Typography>

                {variant.description && (
                    <Typography className="jc-variant-description">
                        {variant.description}
                    </Typography>
                )}

                <Box className="jc-variant-pricing">

                    <Box className="jc-variant-price-box">
                        <span>MRP</span>
                        <strong>
                            {formatPrice(variant.variant_mrp)}
                        </strong>
                    </Box>

                    <Box className="jc-variant-price-box sale">
                        <span>Sale Price</span>
                        <strong>
                            {formatPrice(variant.variant_sale_price)}
                        </strong>
                    </Box>

                    <Box className="jc-variant-price-box">
                        <span>Discount</span>
                        <strong>
                            {Number(
                                variant.variant_discount_percentage || 0
                            )}%
                        </strong>
                    </Box>

                    <Box className="jc-variant-price-box">
                        <span>Stock</span>
                        <strong>
                            {variant.stock_quantity ?? 0}
                        </strong>
                    </Box>

                </Box>

            </Box>
        </Box>
    );
};

export default ProductVariantCard;
