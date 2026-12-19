import { useState } from "react";
import {
  Box,
  Tabs,
  Tab,
  Alert,
  CircularProgress,
  Typography,
} from "@mui/material";

import ProductInformation from "./ProductInformation";
import ProductVariants from "./ProductVariants";
import ProductReview from "./ProductReview";

import { createProduct } from "../../../services/productService";
import { createProductVariant } from "../../../services/productVariantService";
import {
  uploadProductImages,
  uploadVariantImages,
} from "../../../services/productImageService";

import "./AddProduct.css";

const AddProduct = ({ productId = null, onClose, onSaved }) => {
  const [activeTab, setActiveTab] = useState(0);

  const [savedProductId, setSavedProductId] = useState(productId);
  const [productData, setProductData] = useState({});
  const [mainImages, setMainImages] = useState([]);
  const [variants, setVariants] = useState([]);

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // ProductInformation sends (id, data) when the user clicks Next.
  const handleProductSaved = (id, data) => {
    setSavedProductId(id ?? null);
    setProductData(data);
    setError("");
    setActiveTab(1);
  };

  // Extract IDs from either { data: { id } } or { id } response shapes.
  const getResponseId = (response) =>
    response?.data?.data?.id ?? response?.data?.id ?? null;


const handleFinalSave = async () => {
    setError("");
    setSuccess("");

    if (!productData?.category_id) {
        setError("Please select a main category.");
        setActiveTab(0);
        return;
    }

    if (!productData?.product_title || !productData?.product_code) {
        setError("Please complete Product Information.");
        setActiveTab(0);
        return;
    }

    if (!mainImages.length) {
        setError("Please add at least one main product image.");
        setActiveTab(0);
        return;
    }

    // Variants are optional.
    // Validate only if the admin has added variants.
    const invalidVariant = variants.find(
        (variant) =>
            !variant.variant_sku ||
            !variant.variant_mrp ||
            !variant.variant_sale_price ||
            !variant.images?.length
    );

    if (invalidVariant) {
        setError(
            "Every added variant must have a SKU, valid pricing, and at least one image."
        );
        setActiveTab(1);
        return;
    }

    let createdProductId = savedProductId;
    let currentStep = "Creating product";

    try {
        setSaving(true);

        // 1. Create parent product.
        if (!createdProductId) {
            const productPayload = {
                category_id: productData.category_id,
                product_title: productData.product_title,
                product_code: productData.product_code,
                description: productData.description || "",
                mrp: Number(productData.mrp),
                sale_price: Number(productData.sale_price),
                discount_percentage: Number(
                    productData.discount_percentage || 0
                ),
                pricing_mode: productData.pricing_mode,
                is_bestseller: Boolean(productData.is_bestseller),
                is_buy_one_get_one: Boolean(
                    productData.is_buy_one_get_one
                ),
                is_featured: Boolean(productData.is_featured),
                is_new_arrival: Boolean(productData.is_new_arrival),
                status: productData.status || "draft",
            };

            const productResponse = await createProduct(productPayload);

            createdProductId = getResponseId(productResponse);

            if (!createdProductId) {
                throw new Error(
                    "Product was submitted, but the server did not return a product ID."
                );
            }

            setSavedProductId(createdProductId);
        }

        // 2. Upload main product images.
        currentStep = "Uploading main product images";

        const mainFiles = mainImages
            .map((image) => image.file)
            .filter(Boolean);

        if (mainFiles.length) {
            await uploadProductImages(createdProductId, mainFiles);
        }

        // 3. Create variants only if the admin added them.
        for (let index = 0; index < variants.length; index++) {
            const variant = variants[index];

            currentStep = `Creating variant ${index + 1}`;

            const variantPayload = {
                product_name: variant.product_name,
                description: variant.description || "",
                color_name: variant.color_name,
                color_code: variant.color_code,
                variant_sku: variant.variant_sku,
                stock_quantity: Number(variant.stock_quantity),
                variant_mrp: Number(variant.variant_mrp),
                variant_sale_price: Number(variant.variant_sale_price),
                variant_discount_percentage: Number(
                    variant.variant_discount_percentage || 0
                ),
                status: variant.status || "active",
            };

            const variantResponse = await createProductVariant(
                createdProductId,
                variantPayload
            );

            const createdVariantId = getResponseId(variantResponse);

            if (!createdVariantId) {
                throw new Error(
                    `Variant ${index + 1} was submitted, but the server did not return a variant ID.`
                );
            }

            // 4. Upload variant images.
            currentStep = `Uploading images for variant ${index + 1}`;

            const variantFiles = (variant.images || [])
                .map((image) => image.file)
                .filter(Boolean);

            if (variantFiles.length) {
                await uploadVariantImages(
                    createdProductId,
                    createdVariantId,
                    variantFiles
                );
            }
        }

        setSuccess(
            variants.length > 0
                ? "Product, variants, and images saved successfully."
                : "Product and main images saved successfully. No variants added."
        );

        if (onSaved) {
            await onSaved(createdProductId);
        }

        if (onClose) {
            onClose();
        }
    } catch (err) {
        console.error("Final product save error:", err);

        const serverMessage =
            err?.response?.data?.message || err?.message;

        setError(
            `${currentStep} failed. ${
                serverMessage || "Please try again."
            }${
                createdProductId
                    ? ` Product ID: ${createdProductId}.`
                    : ""
            }`
        );
    } finally {
        setSaving(false);
    }
};


  return (
   <Box className="add-product-page">
      <Typography variant="h5" className="add-product-heading">
        {productId ? "Edit Product" : "Add New Product"}
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      {success && (
        <Alert severity="success" sx={{ mb: 2 }}>
          {success}
        </Alert>
      )}

      <Tabs
        value={activeTab}
        onChange={(_, newValue) => {
          if (!saving) {
            setError("");
            setActiveTab(newValue);
          }
        }}
        variant="fullWidth"
        className="add-product-tabs"
      >
        <Tab label="Product Information" />
        <Tab label="Product Variants" />
        <Tab label="Review & Save" />
      </Tabs>

      <Box className="add-product-tab-content">
        {activeTab === 0 && (
          <ProductInformation
            productData={productData}
            setProductData={setProductData}
            mainImages={mainImages}
            setMainImages={setMainImages}
            onSaved={handleProductSaved}
          />
        )}

        {activeTab === 1 && (
          <ProductVariants
            variants={variants}
            onChange={setVariants}
            onBack={() => setActiveTab(0)}
            onNext={() => {
              setError("");
              setActiveTab(2);
            }}
          />
        )}

        {activeTab === 2 && (
          <ProductReview
            productData={productData}
            mainImages={mainImages}
            variants={variants}
            onBack={() => setActiveTab(1)}
            onEditInformation={() => setActiveTab(0)}
            onEditVariants={() => setActiveTab(1)}
            onSave={handleFinalSave}
            saving={saving}
          />
        )}
      </Box>

      {saving && (
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            mt: 2,
          }}
        >
          <CircularProgress size={20} />
          <Typography variant="body2">
            Saving product and uploading images. Please wait...
          </Typography>
        </Box>
      )}
    </Box>
  );
};

export default AddProduct;