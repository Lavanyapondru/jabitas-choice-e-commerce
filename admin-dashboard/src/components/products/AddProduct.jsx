
import { useEffect, useMemo, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Checkbox,
  CircularProgress,
  FormControl,
  FormControlLabel,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Tabs,
  Tab,
  Typography,
} from "@mui/material";

import {
    createProduct,
    getProductById,
    updateProduct
} from "../../services/productService";

import { getAllCategories } from "../../services/categoryService";
import "./ProductFormModal.css";
import ProductVariants from "./ProductVariants";
import "./AddProduct.css";

const initialForm = {
    mainCategory: "",
    subCategory: "",
    childCategory: "",
    product_title: "",
    product_code: "",
    description: "",
    mrp: "",
    pricing_mode: "discount",
    discount_percentage: "",
    sale_price: "",
    is_bestseller: false,
    is_featured: false,
    is_new_arrival: false,
    is_buy_one_get_one: false,
    status: "draft"
};

const AddProduct = ({
    productId = null,
    onClose,
    onSaved
}) => {
    const [activeTab, setActiveTab] = useState(0);
    const [savedProductId, setSavedProductId] = useState(productId);
    const isEditMode = Boolean(productId);

    const [categories, setCategories] = useState([]);
    const [form, setForm] = useState(initialForm);
    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const mainCategories = useMemo(
        () => categories.filter(
            (category) =>
                Number(category.level) === 1 &&
                category.parent_id === null
        ),
        [categories]
    );

    const subCategories = useMemo(
        () => categories.filter(
            (category) =>
                Number(category.level) === 2 &&
                Number(category.parent_id) === Number(form.mainCategory)
        ),
        [categories, form.mainCategory]
    );

    const childCategories = useMemo(
        () => categories.filter(
            (category) =>
                Number(category.level) === 3 &&
                Number(category.parent_id) === Number(form.subCategory)
        ),
        [categories, form.subCategory]
    );

const updateField = (field, value) => {
    setForm((previous) => {
        const updated = {
            ...previous,
            [field]: value
        };

        if (field === "mrp" || field === "sale_price") {
            const mrp = Number(updated.mrp);
            const salePrice = Number(updated.sale_price);

            if (
                updated.mrp !== "" &&
                updated.sale_price !== "" &&
                mrp > 0 &&
                salePrice >= 0 &&
                salePrice <= mrp
            ) {
                updated.discount_percentage = (
                    ((mrp - salePrice) / mrp) * 100
                ).toFixed(2);
            } else {
                updated.discount_percentage = "";
            }
        }

        return updated;
    });
};


    const loadForm = async () => {
        try {
            setLoading(true);
            setError("");
            setSuccess("");

            const categoryResponse = await getAllCategories();
            const categoryList = categoryResponse.categories || [];

            setCategories(categoryList);

            if (productId) {
                const productResponse = await getProductById(productId);
                const product = productResponse.data;

                if (!product) {
                    throw new Error("Product details were not found.");
                }

                const selectedCategory = categoryList.find(
                    (category) =>
                        Number(category.id) === Number(product.category_id)
                );

                const selectedSubCategory = selectedCategory
                    ? categoryList.find(
                        (category) =>
                            Number(category.id) ===
                            Number(selectedCategory.parent_id)
                    )
                    : null;

                const selectedMainCategory = selectedSubCategory
                    ? categoryList.find(
                        (category) =>
                            Number(category.id) ===
                            Number(selectedSubCategory.parent_id)
                    )
                    : null;

setForm({
    ...initialForm,
    ...product,

    product_title: product.product_title ?? "",
    product_code: product.product_code ?? "",
    description: product.description ?? "",

    mainCategory: selectedMainCategory?.id
        ? String(selectedMainCategory.id)
        : "",

    subCategory: selectedSubCategory?.id
        ? String(selectedSubCategory.id)
        : "",

    childCategory: selectedCategory?.id
        ? String(selectedCategory.id)
        : "",

    mrp: product.mrp ?? "",
    sale_price: product.sale_price ?? "",
    discount_percentage: product.discount_percentage ?? "",
    pricing_mode: "sale_price",

    is_bestseller: Boolean(product.is_bestseller),
    is_featured: Boolean(product.is_featured),
    is_new_arrival: Boolean(product.is_new_arrival),
    is_buy_one_get_one: Boolean(product.is_buy_one_get_one)
});
            } else {
                setForm(initialForm);
            }
        } catch (err) {
            console.error("Product form loading error:", err);
            setError(
                err.response?.data?.message ||
                err.message ||
                "Unable to load product form."
            );
        } finally {
            setLoading(false);
        }
    };

useEffect(() => {
    loadForm();
}, [productId]);

    const handleMainCategoryChange = (value) => {
        setForm((previous) => ({
            ...previous,
            mainCategory: value,
            subCategory: "",
            childCategory: ""
        }));
    };

    const handleSubCategoryChange = (value) => {
        setForm((previous) => ({
            ...previous,
            subCategory: value,
            childCategory: ""
        }));
    };

    // const handlePricingModeChange = (value) => {
    //     setForm((previous) => ({
    //         ...previous,
    //         pricing_mode: value,
    //         discount_percentage: "",
    //         sale_price: ""
    //     }));
    // };



const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setSuccess("");

    // Category validation
    if (
        !form.mainCategory ||
        !form.subCategory ||
        !form.childCategory
    ) {
        setError("Please select all three category levels.");
        return;
    }

    // Product information validation
 const productTitle = String(form.product_title ?? "").trim();
const productCode = String(form.product_code ?? "").trim();
const description = String(form.description ?? "").trim();

if (!productTitle || !productCode) {
    setError("Product title and product code are required.");
    return;
}

    // Pricing validation
    const mrp = Number(form.mrp);
    const salePrice = Number(form.sale_price);

    if (
        form.mrp === "" ||
        !Number.isFinite(mrp) ||
        mrp <= 0
    ) {
        setError("Please enter a valid MRP.");
        return;
    }

    if (
        form.sale_price === "" ||
        !Number.isFinite(salePrice) ||
        salePrice < 0 ||
        salePrice > mrp
    ) {
        setError("Sale price must be between 0 and MRP.");
        return;
    }

    // Automatically calculate discount
    const discountPercentage = Number(
        (((mrp - salePrice) / mrp) * 100).toFixed(2)
    );

    const payload = {
        category_id: Number(form.childCategory),
        product_title: productTitle,
        product_code: productCode,
        description,

        mrp,
        sale_price: salePrice,
        discount_percentage: discountPercentage,
        pricing_mode: "sale_price",

        is_bestseller: form.is_bestseller,
        is_featured: form.is_featured,
        is_new_arrival: form.is_new_arrival,
        is_buy_one_get_one: form.is_buy_one_get_one,

        status: form.status
    };

try {
    setSaving(true);

    let currentProductId = productId;

    if (isEditMode) {
        await updateProduct(productId, payload);
        setSuccess("Product updated successfully.");
    } else {
     const response = await createProduct(payload);

console.log("Create Product Response:", response);

const responseBody = response?.data ?? response;

currentProductId =
  responseBody?.data?.id ??
  responseBody?.id ??
  responseBody?.data?.productId ??
  responseBody?.productId;

if (!currentProductId) {
  throw new Error(
    "Product was created, but the product ID could not be extracted. Check the console response."
  );
}

setSavedProductId(currentProductId);
setSuccess("Product created successfully.");

        if (!currentProductId) {
            throw new Error("Product saved, but its ID was not returned.");
        }

        setSavedProductId(currentProductId);
        setSuccess("Product created successfully.");
    }

    setSavedProductId(currentProductId);
    await onSaved?.();

    // Continue to the variants tab after saving.
    setActiveTab(1);

} catch (err) {
    console.error("Save Product Error:", err);

    setError(
        err.response?.data?.message ||
        err.message ||
        "Unable to save product. Please try again."
    );
} finally {
    setSaving(false);
}
};


return (
    <div className="add-product-page">

        <div className="add-product-header">
            <div>
                <span>JABITA'S CHOICE / CATALOGUE</span>
                <h2>{isEditMode ? "Edit Product" : "Add New Product"}</h2>
                <p>Manage product details, variants and images.</p>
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
  <div className="add-product-tab-content">

    {loading ? (
      <Box className="pfm-loading">
        <CircularProgress sx={{ color: "#641B32" }} />
        <p>Loading product information...</p>
      </Box>
    ) : (
      <form id="product-form" onSubmit={handleSubmit}>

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

        {/* 01 - CATEGORY SELECTION */}
        <section className="pfm-section">
          <div className="pfm-section-heading">
            <span className="pfm-step">01</span>
            <div>
              <h3>Product Category</h3>
              <p>Select the category from main to deepest level.</p>
            </div>
          </div>

          <div className="pfm-grid pfm-grid-three">
            <FormControl fullWidth>
              <InputLabel>Main Category *</InputLabel>
              <Select
                value={form.mainCategory}
                label="Main Category *"
                onChange={(e) =>
                  handleMainCategoryChange(e.target.value)
                }
              >
                {mainCategories.map((category) => (
                  <MenuItem key={category.id} value={String(category.id)}>
                    {category.category_name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <FormControl fullWidth disabled={!form.mainCategory}>
              <InputLabel>Subcategory *</InputLabel>
              <Select
                value={form.subCategory}
                label="Subcategory *"
                onChange={(e) =>
                  handleSubCategoryChange(e.target.value)
                }
              >
                {subCategories.map((category) => (
                  <MenuItem key={category.id} value={String(category.id)}>
                    {category.category_name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <FormControl fullWidth disabled={!form.subCategory}>
              <InputLabel>Child Category *</InputLabel>
              <Select
                value={form.childCategory}
                label="Child Category *"
                onChange={(e) =>
                  updateField("childCategory", e.target.value)
                }
              >
                {childCategories.map((category) => (
                  <MenuItem key={category.id} value={String(category.id)}>
                    {category.category_name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </div>

          <p className="pfm-hint">
            Products can only be assigned to an active level-3 category.
          </p>
        </section>

        {/* 02 - PRODUCT INFORMATION */}
        <section className="pfm-section">
          <div className="pfm-section-heading">
            <span className="pfm-step">02</span>
            <div>
              <h3>Product Information</h3>
              <p>Enter the basic details of your product.</p>
            </div>
          </div>

          <div className="pfm-grid pfm-grid-two">
            <TextField
              label="Product Title *"
              value={form.product_title}
              onChange={(e) =>
                updateField("product_title", e.target.value)
              }
              fullWidth
              required
            />

            <TextField
              label="Product Code / SKU *"
              value={form.product_code}
              onChange={(e) =>
                updateField("product_code", e.target.value)
              }
              fullWidth
              required
            />

            <TextField
              label="Product Description"
              value={form.description}
              onChange={(e) =>
                updateField("description", e.target.value)
              }
              fullWidth
              multiline
              minRows={3}
              className="pfm-full-width"
            />
          </div>
        </section>

        {/* 03 - PRODUCT PRICING */}
        <section className="pfm-section">
          <div className="pfm-section-heading">
            <span className="pfm-step">03</span>
            <div>
              <h3>Product Pricing</h3>
              <p>
                Enter MRP and sale price. Discount is calculated automatically.
              </p>
            </div>
          </div>

          <div className="pfm-grid pfm-grid-three">
            
  <TextField
  label="MRP (₹)"
  type="number"
  value={form.mrp}
  onChange={(e) => updateField("mrp", e.target.value)}
slotProps={{
    htmlInput: {
        min: 0,
        step: 0.01
    }
}}
  fullWidth
/>

<TextField
  label="Sale Price (₹)"
  type="number"
  value={form.sale_price}
  onChange={(e) => updateField("sale_price", e.target.value)}
 slotProps={{
    htmlInput: {
        min: 0,
        step: 0.01
    }
}}
  fullWidth
/>

<TextField
  label="Discount (%)"
  type="number"
  value={form.discount_percentage}
slotProps={{
    input: {
        readOnly: true
    }
}}
  fullWidth
/>
          </div>
        </section>

        {/* 04 - PRODUCT LABELS */}
        <section className="pfm-section">
          <div className="pfm-section-heading">
            <span className="pfm-step">04</span>
            <div>
              <h3>Product Labels</h3>
              <p>
                Select which promotional labels should appear for this product.
              </p>
            </div>
          </div>

          <div className="pfm-label-grid">
            <FormControlLabel
              control={
                <Checkbox
                  checked={form.is_bestseller}
                  onChange={(e) =>
                    updateField("is_bestseller", e.target.checked)
                  }
                />
              }
              label="Bestseller"
            />

            <FormControlLabel
              control={
                <Checkbox
                  checked={form.is_featured}
                  onChange={(e) =>
                    updateField("is_featured", e.target.checked)
                  }
                />
              }
              label="Featured"
            />

            <FormControlLabel
              control={
                <Checkbox
                  checked={form.is_new_arrival}
                  onChange={(e) =>
                    updateField("is_new_arrival", e.target.checked)
                  }
                />
              }
              label="New Arrival"
            />

            <FormControlLabel
              control={
                <Checkbox
                  checked={form.is_buy_one_get_one}
                  onChange={(e) =>
                    updateField("is_buy_one_get_one", e.target.checked)
                  }
                />
              }
              label="Buy One Get One"
            />
          </div>
        </section>

        {/* 05 - PRODUCT STATUS */}
        <section className="pfm-section">
          <div className="pfm-section-heading">
            <span className="pfm-step">05</span>
            <div>
              <h3>Product Status</h3>
              <p>Choose the current catalogue status.</p>
            </div>
          </div>

          <FormControl fullWidth className="pfm-status-select">
            <InputLabel>Status</InputLabel>
            <Select
              value={form.status}
              label="Status"
              onChange={(e) =>
                updateField("status", e.target.value)
              }
            >
              <MenuItem value="draft">Draft</MenuItem>
              <MenuItem value="active">Active</MenuItem>
              <MenuItem value="inactive">Inactive</MenuItem>
            </Select>
          </FormControl>
        </section>

        <Button
          type="submit"
          variant="contained"
          disabled={loading || saving}
          className="pfm-save-button"
        >
          {saving ? (
            <CircularProgress size={20} color="inherit" />
          ) : isEditMode ? (
            "Update Product & Continue"
          ) : (
            "Save & Continue"
          )}
        </Button>

      </form>
    )}
  </div>
)}


    {activeTab === 1 && savedProductId && (
  <Box className="add-product-tab-content">
    <Typography variant="body2" sx={{ mb: 2 }}>
      Product ID: {savedProductId}
    </Typography>

    <ProductVariants
      embedded
      productId={savedProductId}
      productTitle={form.product_title}
    />
  </Box>
)}

    </div>
);
};
export default AddProduct;
