
import { useEffect, useState } from "react";

import {
    Alert,
    Box,
    Button,
    Checkbox,
    CircularProgress,
    FormControlLabel,
    Grid,
    MenuItem,
    TextField,
    Typography
} from "@mui/material";

import {
    createProduct,
    getProductById,
    updateProduct
} from "../../../services/productService";

import { getAllCategories } from "../../../services/categoryService";

import CategorySelector from "./CategorySelector";

const initialForm = {
    mainCategory: "",
    subCategory: "",
    childCategory: "",

    product_title: "",
    product_code: "",
    description: "",

    // Temporary compatibility with the current product API.
    mrp: "",
    sale_price: "",
    discount_percentage: "",
    pricing_mode: "sale_price",

    is_bestseller: false,
    is_buy_one_get_one: false,
    is_featured: false,
    is_new_arrival: false,

    status: "draft"
};

const ProductInformation = ({
    productId = null,
    productData = {},
    setProductData,
    onSaved
}) => {
    const [form, setForm] = useState({
        ...initialForm,
        ...productData
    });

    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        loadProductInformation();
    }, [productId]);

    const loadProductInformation = async () => {
        try {
            setLoading(true);
            setError("");

            const categoryResponse = await getAllCategories();
            const categoryList = categoryResponse.categories || [];

            setCategories(categoryList);

            if (productId) {
                const response = await getProductById(productId);
                const product = response.data?.data || response.data;

                if (!product) {
                    throw new Error("Product information not found.");
                }

                const selectedCategory = categoryList.find(
                    (item) =>
                        Number(item.id) === Number(product.category_id)
                );

                let mainCategory = "";
                let subCategory = "";
                let childCategory = "";

                if (selectedCategory) {
                    if (Number(selectedCategory.level) === 1) {
                        mainCategory = String(selectedCategory.id);
                    }

                    if (Number(selectedCategory.level) === 2) {
                        subCategory = String(selectedCategory.id);

                        const parent = categoryList.find(
                            (item) =>
                                Number(item.id) ===
                                Number(selectedCategory.parent_id)
                        );

                        mainCategory = parent ? String(parent.id) : "";
                    }

                    if (Number(selectedCategory.level) === 3) {
                        childCategory = String(selectedCategory.id);

                        const parent = categoryList.find(
                            (item) =>
                                Number(item.id) ===
                                Number(selectedCategory.parent_id)
                        );

                        subCategory = parent ? String(parent.id) : "";

                        const root = parent
                            ? categoryList.find(
                                (item) =>
                                    Number(item.id) ===
                                    Number(parent.parent_id)
                            )
                            : null;

                        mainCategory = root ? String(root.id) : "";
                    }
                }

                const loadedForm = {
                    ...initialForm,
                    ...product,

                    mainCategory,
                    subCategory,
                    childCategory,

                    product_title: product.product_title || "",
                    product_code: product.product_code || "",
                    description: product.description || "",

                    mrp: product.mrp ?? "",
                    sale_price: product.sale_price ?? "",
                    discount_percentage:
                        product.discount_percentage ?? "",

                    pricing_mode: "sale_price",

                    is_bestseller: Boolean(product.is_bestseller),
                    is_buy_one_get_one: Boolean(product.is_buy_one_get_one),
                    is_featured: Boolean(product.is_featured),
                    is_new_arrival: Boolean(product.is_new_arrival),

                    status: product.status || "draft"
                };

                setForm(loadedForm);
                setProductData?.(loadedForm);
            } else {
                setForm({
                    ...initialForm,
                    ...productData
                });
            }
        } catch (err) {
            console.error("Product information loading error:", err);

            setError(
                err.response?.data?.message ||
                err.message ||
                "Unable to load product information."
            );
        } finally {
            setLoading(false);
        }
    };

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
                    salePrice > 0 &&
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

    const handleCategoryChange = (selection) => {
        setForm((previous) => ({
            ...previous,
            ...selection
        }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError("");

        if (!form.mainCategory) {
            setError("Please select a main category.");
            return;
        }

        if (!form.product_title.trim()) {
            setError("Product title is required.");
            return;
        }

        if (!form.product_code.trim()) {
            setError("Product code is required.");
            return;
        }

        const selectedCategoryId =
            form.childCategory ||
            form.subCategory ||
            form.mainCategory;

        const mrp = Number(form.mrp);
        const salePrice = Number(form.sale_price);

        // Temporary validation until parent pricing is removed
        // from the existing backend product model.
        if (!Number.isFinite(mrp) || mrp <= 0) {
            setError("Enter a valid product MRP.");
            return;
        }

        if (
            !Number.isFinite(salePrice) ||
            salePrice <= 0 ||
            salePrice > mrp
        ) {
            setError("Sale price must be greater than zero and cannot exceed MRP.");
            return;
        }

        const discount = Number(
            (((mrp - salePrice) / mrp) * 100).toFixed(2)
        );

        const payload = {
            category_id: Number(selectedCategoryId),

            product_title: form.product_title.trim(),
            product_code: form.product_code.trim(),
            description: form.description.trim(),

            mrp,
            sale_price: salePrice,
            discount_percentage: discount,
            pricing_mode: "sale_price",

            is_bestseller: form.is_bestseller,
            is_buy_one_get_one: form.is_buy_one_get_one,
            is_featured: form.is_featured,
            is_new_arrival: form.is_new_arrival,

            status: form.status
        };

        try {
            setSaving(true);

            let currentProductId = productId;

            if (productId) {
                await updateProduct(productId, payload);
            } else {
                const response = await createProduct(payload);

                currentProductId =
                    response.data?.data?.id ||
                    response.data?.id;

                if (!currentProductId) {
                    throw new Error(
                        "Product saved, but the product ID was not returned."
                    );
                }
            }

            const savedData = {
                ...form,
                ...payload
            };

            setProductData?.(savedData);

            onSaved?.(currentProductId, savedData);

        } catch (err) {
            console.error("Save Product Information Error:", err);

            setError(
                err.response?.data?.message ||
                err.message ||
                "Unable to save product information."
            );
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <Box className="jc-product-loading">
                <CircularProgress />
                <Typography>Loading product information...</Typography>
            </Box>
        );
    }

    return (
        <Box className="jc-product-information">

            <Box className="jc-form-section">
                <CategorySelector
                    categories={categories}
                    value={form}
                    onChange={handleCategoryChange}
                />
            </Box>

            {error && (
                <Alert severity="error" sx={{ mb: 3 }}>
                    {error}
                </Alert>
            )}

            <form onSubmit={handleSubmit}>

                <Box className="jc-form-section">

                    <div className="jc-form-section-heading">
                        <span className="jc-form-step">02</span>

                        <div>
                            <h3>Product Information</h3>
                            <p>
                                Enter the main details of your product.
                            </p>
                        </div>
                    </div>

                    <Grid container spacing={2.5}>

                        <Grid item xs={12} md={6}>
                            <TextField
                                fullWidth
                                required
                                label="Product Title"
                                placeholder="Example: Soft Handloom Pattu Saree"
                                value={form.product_title}
                                onChange={(e) =>
                                    updateField("product_title", e.target.value)
                                }
                            />
                        </Grid>

                        <Grid item xs={12} md={6}>
                            <TextField
                                fullWidth
                                required
                                label="Product Code / Parent SKU"
                                placeholder="Example: JC-PATTU-001"
                                value={form.product_code}
                                onChange={(e) =>
                                    updateField("product_code", e.target.value)
                                }
                            />
                        </Grid>

                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                multiline
                                minRows={4}
                                label="Product Description"
                                placeholder="Describe the product..."
                                value={form.description}
                                onChange={(e) =>
                                    updateField("description", e.target.value)
                                }
                            />
                        </Grid>

                    </Grid>
                </Box>

                <Box className="jc-form-section">

                    <div className="jc-form-section-heading">
                        <span className="jc-form-step">03</span>

                        <div>
                            <h3>Product Labels</h3>
                            <p>
                                Select the labels that apply to this product.
                            </p>
                        </div>
                    </div>

                    <Grid container spacing={1}>

                        <Grid item xs={12} sm={6}>
                            <FormControlLabel
                                control={
                                    <Checkbox
                                        checked={form.is_bestseller}
                                        onChange={(e) =>
                                            updateField(
                                                "is_bestseller",
                                                e.target.checked
                                            )
                                        }
                                        sx={{
                                            color: "#641B32",
                                            "&.Mui-checked": {
                                                color: "#641B32"
                                            }
                                        }}
                                    />
                                }
                                label="Bestseller"
                            />
                        </Grid>

                        <Grid item xs={12} sm={6}>
                            <FormControlLabel
                                control={
                                    <Checkbox
                                        checked={form.is_featured}
                                        onChange={(e) =>
                                            updateField(
                                                "is_featured",
                                                e.target.checked
                                            )
                                        }
                                        sx={{
                                            color: "#641B32",
                                            "&.Mui-checked": {
                                                color: "#641B32"
                                            }
                                        }}
                                    />
                                }
                                label="Featured Product"
                            />
                        </Grid>

                        <Grid item xs={12} sm={6}>
                            <FormControlLabel
                                control={
                                    <Checkbox
                                        checked={form.is_new_arrival}
                                        onChange={(e) =>
                                            updateField(
                                                "is_new_arrival",
                                                e.target.checked
                                            )
                                        }
                                        sx={{
                                            color: "#641B32",
                                            "&.Mui-checked": {
                                                color: "#641B32"
                                            }
                                        }}
                                    />
                                }
                                label="New Arrival"
                            />
                        </Grid>

                        <Grid item xs={12} sm={6}>
                            <FormControlLabel
                                control={
                                    <Checkbox
                                        checked={form.is_buy_one_get_one}
                                        onChange={(e) =>
                                            updateField(
                                                "is_buy_one_get_one",
                                                e.target.checked
                                            )
                                        }
                                        sx={{
                                            color: "#641B32",
                                            "&.Mui-checked": {
                                                color: "#641B32"
                                            }
                                        }}
                                    />
                                }
                                label="Buy One Get One"
                            />
                        </Grid>

                    </Grid>
                </Box>

                <Box className="jc-form-section">

                    <div className="jc-form-section-heading">
                        <span className="jc-form-step">04</span>

                        <div>
                            <h3>Product Status</h3>
                            <p>Choose the current product status.</p>
                        </div>
                    </div>

                    <TextField
                        select
                        fullWidth
                        label="Product Status"
                        value={form.status}
                        onChange={(e) =>
                            updateField("status", e.target.value)
                        }
                    >
                        <MenuItem value="draft">Draft</MenuItem>
                        <MenuItem value="active">Active</MenuItem>
                        <MenuItem value="inactive">Inactive</MenuItem>
                    </TextField>

                </Box>

                {/*
                  TEMPORARY COMPATIBILITY NOTE:
                  The current backend still requires parent product MRP
                  and sale price. We will remove this section after updating
                  the backend so all pricing belongs to individual variants.
                */}

                <Box className="jc-form-section jc-legacy-pricing">

                    <div className="jc-form-section-heading">
                        <span className="jc-form-step">05</span>

                        <div>
                            <h3>Temporary Product Pricing</h3>
                            <p>
                                Required by the current backend. Variant-specific
                                pricing will be managed separately.
                            </p>
                        </div>
                    </div>

                    <Grid container spacing={2.5}>

                        <Grid item xs={12} sm={6}>
                            <TextField
                                fullWidth
                                type="number"
                                label="Temporary Product MRP (₹)"
                                value={form.mrp}
                                onChange={(e) =>
                                    updateField("mrp", e.target.value)
                                }
                                inputProps={{ min: 0.01, step: 0.01 }}
                            />
                        </Grid>

                        <Grid item xs={12} sm={6}>
                            <TextField
                                fullWidth
                                type="number"
                                label="Temporary Product Sale Price (₹)"
                                value={form.sale_price}
                                onChange={(e) =>
                                    updateField("sale_price", e.target.value)
                                }
                                inputProps={{ min: 0.01, step: 0.01 }}
                            />
                        </Grid>

                        <Grid item xs={12}>
                            <Typography color="text.secondary" variant="body2">
                                Calculated discount: {form.discount_percentage
                                    ? `${form.discount_percentage}%`
                                    : "—"}
                            </Typography>
                        </Grid>

                    </Grid>
                </Box>

                <Box className="jc-product-form-actions">

                    <Button
                        type="submit"
                        variant="contained"
                        disabled={saving}
                        sx={{
                            backgroundColor: "#641B32",
                            borderRadius: "8px",
                            px: 4,
                            py: 1.3,
                            fontWeight: 700,
                            "&:hover": {
                                backgroundColor: "#8E2945"
                            }
                        }}
                    >
                        {saving
                            ? "Saving..."
                            : productId
                                ? "Update & Continue"
                                : "Save & Continue"}
                    </Button>

                </Box>

            </form>

        </Box>
    );
};

export default ProductInformation;
