import { useState } from "react";
import { Box, Tabs, Tab } from "@mui/material";

import ProductInformation from "./ProductInformation";
import "./AddProduct.css";
const AddProduct = ({ productId = null, onClose, onSaved }) => {
    const [activeTab, setActiveTab] = useState(0);
    const [savedProductId, setSavedProductId] = useState(productId);
    const [productData, setProductData] = useState({});

    const handleProductSaved = (id, data) => {
        setSavedProductId(id);
        setProductData(data);
        setActiveTab(1);
        onSaved?.();
    };

    return (
        <Box className="add-product-page">

            <div className="add-product-header">
                <div>
                    <span>JABITA'S CHOICE / CATALOGUE</span>
                    <h2>{productId ? "Edit Product" : "Add New Product"}</h2>
                    <p>Manage product information, variants and images.</p>
                </div>

                <button type="button" onClick={onClose}>
                    Back to Products
                </button>
            </div>

            <Tabs
                value={activeTab}
                onChange={(event, value) => {
                    if (value === 1 && !savedProductId) return;
                    setActiveTab(value);
                }}
            >
                <Tab label="Product Information" />
                <Tab label="Variants & Images" disabled={!savedProductId} />
            </Tabs>

            {activeTab === 0 && (
                <ProductInformation
                    productId={productId}
                    productData={productData}
                    setProductData={setProductData}
                    onSaved={handleProductSaved}
                />
            )}

            {activeTab === 1 && (
                <div className="jc-form-section">
                    Product Variants and Images will be integrated here next.
                </div>
            )}

        </Box>
    );
};

export default AddProduct;