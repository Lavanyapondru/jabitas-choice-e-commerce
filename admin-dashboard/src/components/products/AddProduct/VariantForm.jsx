
import { useState } from "react";
import {
    Box,
    Button,
    Grid,
    MenuItem,
    TextField,
    Typography,
    Alert
} from "@mui/material";

import VariantImageGallery from "./VariantImageGallery";

const initialForm = {
    product_name: "",
    description: "",
    color_name: "",
    color_code: "#641B32",
    variant_sku: "",
    variant_mrp: "",
    variant_sale_price: "",
variant_discount_percentage: "",
    stock_quantity: "",
    status: "active"
};

const VariantForm = ({ onSave, onCancel }) => {
    const [form, setForm] = useState(initialForm);
    const [images, setImages] = useState([]);
    const [error, setError] = useState("");


const [pricingInput, setPricingInput] = useState("sale");

const updateField = (field, value) => {
    setForm((previous) => {
        const updated = {
            ...previous,
            [field]: value,
        };

        const mrp = Number(updated.variant_mrp);

        // MRP + Sale Price → Discount
        if (field === "variant_sale_price") {
            setPricingInput("sale");

            const sale = Number(value);

            updated.variant_discount_percentage =
                updated.variant_mrp !== "" &&
                mrp > 0 &&
                value !== "" &&
                sale >= 0 &&
                sale <= mrp
                    ? Number((((mrp - sale) / mrp) * 100).toFixed(2))
                    : "";
        }

        // MRP + Discount → Sale Price
        if (field === "variant_discount_percentage") {
            setPricingInput("discount");

            const discount = Number(value);

            updated.variant_sale_price =
                updated.variant_mrp !== "" &&
                mrp > 0 &&
                value !== "" &&
                discount >= 0 &&
                discount <= 100
                    ? Number((mrp * (1 - discount / 100)).toFixed(2))
                    : "";
        }

        // Recalculate when MRP changes, based on the last edited pricing field.
        if (field === "variant_mrp") {
            if (value !== "" && mrp > 0) {
                if (pricingInput === "discount") {
                    const discount = Number(updated.variant_discount_percentage);

                    if (
                        updated.variant_discount_percentage !== "" &&
                        discount >= 0 &&
                        discount <= 100
                    ) {
                        updated.variant_sale_price = Number(
                            (mrp * (1 - discount / 100)).toFixed(2)
                        );
                    }
                } else if (updated.variant_sale_price !== "") {
                    const sale = Number(updated.variant_sale_price);

                    updated.variant_discount_percentage =
                        sale >= 0 && sale <= mrp
                            ? Number((((mrp - sale) / mrp) * 100).toFixed(2))
                            : "";
                }
            } else {
                updated.variant_sale_price = "";
                updated.variant_discount_percentage = "";
            }
        }

        return updated;
    });

    setError("");
};


    const handleSubmit = () => {
        const mrp = Number(form.variant_mrp);
        const sale = Number(form.variant_sale_price);
        const stock = Number(form.stock_quantity);

        if (!form.product_name.trim()) {
    setError("Please enter the product name.");
    return;
}

        if (!form.color_name.trim()) {
            setError("Please enter the colour name.");
            return;
        }

        if (!/^#[0-9A-Fa-f]{6}$/.test(form.color_code)) {
            setError("Please enter a valid colour code.");
            return;
        }

        if (!form.variant_sku.trim()) {
            setError("Please enter the variant SKU.");
            return;
        }

        if (!Number.isFinite(mrp) || mrp <= 0) {
            setError("Enter a valid MRP.");
            return;
        }

        if (!Number.isFinite(sale) || sale <= 0 || sale > mrp) {
            setError("Sale price must be greater than zero and cannot exceed MRP.");
            return;
        }

        if (
            form.stock_quantity === "" ||
            !Number.isInteger(stock) ||
            stock < 0
        ) {
            setError("Enter a valid stock quantity.");
            return;
        }

        if (images.length === 0) {
            setError("Please upload at least one image for this variant.");
            return;
        }

onSave({
    ...form,
    product_name: form.product_name.trim(),
    description: form.description.trim(),
    color_name: form.color_name.trim(),
    variant_sku: form.variant_sku.trim(),
    variant_mrp: mrp,
    variant_sale_price: sale,
    variant_discount_percentage: Number(
        (((mrp - sale) / mrp) * 100).toFixed(2)
    ),
    stock_quantity: stock,
    images
});

        setForm(initialForm);
        setImages([]);
        setError("");
    };

    return (
        <Box className="jc-form-section jc-variant-form">
            <Box className="jc-form-section-heading">
                <Box className="jc-form-step">01</Box>
                <Box>
                    <Typography variant="h6">
                        Add Variant Information
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        Enter the colour, pricing, stock and images.
                    </Typography>
                </Box>
            </Box>

            {error && (
                <Alert severity="error" sx={{ mb: 2 }}>
                    {error}
                </Alert>
            )}

            <Grid container spacing={2.5}>
                {/* Product Name - Required */}
<Grid size={{ xs: 12 }}>
    <TextField
        fullWidth
        required
        label="Product Name"
        placeholder="Example: Soft Handloom Pattu Saree"
        value={form.product_name}
        onChange={(e) =>
            updateField("product_name", e.target.value)
        }
    />
</Grid>

{/* Description - Optional */}
<Grid size={{ xs: 12 }}>
    <TextField
        fullWidth
        multiline
        minRows={2}
        maxRows={3}
        label="Description (Optional)"
        placeholder="Enter product or variant description..."
        value={form.description}
        onChange={(e) =>
            updateField("description", e.target.value)
        }
    />
</Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                    <TextField
                        fullWidth
                        required
                        label="Colour Name"
                        placeholder="Example: Maroon"
                        value={form.color_name}
                        onChange={(e) =>
                            updateField("color_name", e.target.value)
                        }
                    />
                </Grid>

                <Grid size={{ xs: 12, md: 6 }}>
                    <TextField
                        fullWidth
                        required
                        label="Colour Code"
                        value={form.color_code}
                        onChange={(e) =>
                            updateField("color_code", e.target.value)
                        }
slotProps={{
    input: {
        endAdornment: (
            <input
                type="color"
                value={form.color_code}
                onChange={(e) =>
                    updateField("color_code", e.target.value)
                }
                style={{
                    width: 38,
                    height: 30,
                    border: 0,
                    cursor: "pointer"
                }}
            />
        )
    }
}}
                    />
                </Grid>

                <Grid size={{ xs: 12, md: 6 }}>
                    <TextField
                        fullWidth
                        required
                        label="Variant SKU"
                        placeholder="Example: JC-SAREE-MAR-01"
                        value={form.variant_sku}
                        onChange={(e) =>
                            updateField("variant_sku", e.target.value)
                        }
                    />
                </Grid>

                <Grid size={{ xs: 12, md: 6 }}>
                    <TextField
                        fullWidth
                        required
                        type="number"
                        label="Stock Quantity"
                        value={form.stock_quantity}
                        onChange={(e) =>
                            updateField("stock_quantity", e.target.value)
                        }
                        slotProps={{
    htmlInput: {
        min: 0,
        step: 1
    }
}}
                    />
                </Grid>


<Box
    sx={{
        display: "grid",
        gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
        gap: 2,
        width: "100%",
        mt: 2,
    }}
>
    <TextField
        fullWidth
        required
        type="number"
        label="MRP (₹)"
        value={form.variant_mrp}
        onChange={(e) =>
            updateField("variant_mrp", e.target.value)
        }
        slotProps={{
            htmlInput: {
                min: 0.01,
                step: 0.01,
            },
        }}
    />

    <TextField
        fullWidth
        required
        type="number"
        label="Sale Price (₹)"
        value={form.variant_sale_price}
        onChange={(e) =>
            updateField("variant_sale_price", e.target.value)
        }
        slotProps={{
            htmlInput: {
                min: 0,
                step: 0.01,
            },
        }}
    />

    <TextField
        fullWidth
        type="number"
        label="Discount (%)"
        value={form.variant_discount_percentage}
        onChange={(e) =>
            updateField("variant_discount_percentage", e.target.value)
        }
        slotProps={{
            htmlInput: {
                min: 0,
                max: 100,
                step: 0.01,
            },
        }}
    />
</Box>


                <Grid size={{ xs: 12, md: 6 }}>
                    <TextField
                        select
                        fullWidth
                        label="Variant Status"
                        value={form.status}
                        onChange={(e) =>
                            updateField("status", e.target.value)
                        }
                    >
                        <MenuItem value="active">Active</MenuItem>
                        <MenuItem value="inactive">Inactive</MenuItem>
                    </TextField>
                </Grid>
            </Grid>

            <VariantImageGallery
                images={images}
                onChange={setImages}
            />

            <Box
                sx={{
                    display: "flex",
                    justifyContent: "flex-end",
                    gap: 2,
                    mt: 3
                }}
            >
                {onCancel && (
                    <Button
                        variant="outlined"
                        onClick={onCancel}
                    >
                        Cancel
                    </Button>
                )}

                <Button
                    variant="contained"
                    onClick={handleSubmit}
                >
                    Add Variant
                </Button>
            </Box>
        </Box>
    );
};

export default VariantForm;
