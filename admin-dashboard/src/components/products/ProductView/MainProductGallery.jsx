
import { useState } from "react";
import { Box, Typography } from "@mui/material";

const MainProductGallery = ({ images = [], productTitle = "Product" }) => {
    const [activeIndex, setActiveIndex] = useState(0);

    if (!images.length) {
        return (
            <Box className="jc-main-gallery-empty">
                <Typography>No product images available</Typography>
            </Box>
        );
    }

    const activeImage = images[activeIndex];

    return (
        <Box className="jc-main-gallery">
            <Box className="jc-main-gallery-layout">
                <Box className="jc-main-image">
                    <img
                        src={activeImage.url}
                        alt={productTitle}
                    />
                </Box>

                <Box className="jc-main-thumbnails">
                    {images.map((image, index) => (
                        <button
                            type="button"
                            key={image.id ?? `${image.url}-${index}`}
                            className={`jc-main-thumbnail ${
                                activeIndex === index ? "active" : ""
                            }`}
                            onClick={() => setActiveIndex(index)}
                            aria-label={`View product image ${index + 1}`}
                        >
                            <img src={image.url} alt="" />
                        </button>
                    ))}
                </Box>
            </Box>
        </Box>
    );
};

export default MainProductGallery;
