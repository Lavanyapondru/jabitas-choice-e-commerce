
import { useState } from "react";
import {
    Box,
    Button,
    Typography,
    Tabs,
    Tab,
    Divider
} from "@mui/material";

import ProductInformation from "./ProductInformation";
import ProductMainImages from "./ProductMainImages";
import ProductVariants from "./ProductVariants";
import ProductReview from "./ProductReview";

import "./AddProduct.css";

const AddProduct = ({ productId = null, onClose, onSaved }) => {
    const [activeStep, setActiveStep] = useState(0);
    const [savedProductId, setSavedProductId] = useState(productId);

    const [productData, setProductData] = useState({});
    const [mainImages, setMainImages] = useState([]);
    const [variants, setVariants] = useState([]);

    const steps = [
        "Product Information",
        "Main Images",
        "Product Variants",
        "Review & Save"
    ];

    return (
        <Box className="jc-add-product-page">

            <Box className="jc-add-product-header">
                <Box>
                    <Typography variant="overline">
                        JABITA'S CHOICE / CATALOGUE
                    </Typography>

                    <Typography variant="h4">
                        {productId ? "Edit Product" : "Add New Product"}
                    </Typography>

                    <Typography variant="body2">
                        Manage product details, images and colour variants.
                    </Typography>
                </Box>

                <Button variant="outlined" onClick={onClose}>
                    Back to Products
                </Button>
            </Box>

            <Divider sx={{ my: 3 }} />

            <Tabs
                value={activeStep}
                onChange={(event, value) => setActiveStep(value)}
                variant="scrollable"
                scrollButtons="auto"
            >
                {steps.map((step, index) => (
                    <Tab
                        key={step}
                        label={step}
                        disabled={index > 0 && !savedProductId}
                    />
                ))}
            </Tabs>

            <Box className="jc-add-product-content">

                {activeStep === 0 && (
                    <ProductInformation
                        productId={savedProductId}
                        productData={productData}
                        setProductData={setProductData}
                        onSaved={(id, data) => {
                            setSavedProductId(id);
                            setProductData(data);
                            setActiveStep(1);
                        }}
                    />
                )}

                {activeStep === 1 && (
                    <ProductMainImages
                        productId={savedProductId}
                        images={mainImages}
                        setImages={setMainImages}
                        onNext={() => setActiveStep(2)}
                    />
                )}

                {activeStep === 2 && (
                    <ProductVariants
                        productId={savedProductId}
                        variants={variants}
                        setVariants={setVariants}
                        onNext={() => setActiveStep(3)}
                    />
                )}

                {activeStep === 3 && (
                    <ProductReview
                        productId={savedProductId}
                        productData={productData}
                        mainImages={mainImages}
                        variants={variants}
                        onSaved={onSaved}
                    />
                )}

            </Box>

        </Box>
    );
};

export default AddProduct;
