
import { useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  MenuItem,
  Grid,
  Box,
  Typography,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  IconButton,
  Chip,
  CircularProgress,
  Alert,
  Tooltip,
} from "@mui/material";

import {
  Add,
  Edit,
  Delete,
  Close,
} from "@mui/icons-material";

import {
  getProductVariants,
  createProductVariant,
  updateProductVariant,
  deleteProductVariant,
} from "../../services/productVariantService";
import { PhotoLibrary } from "@mui/icons-material";
import ProductVariantGallery from "./ProductVariantGallery";
import "./ProductVariants.css";

const initialForm = {
  color_name: "",
  color_code: "#641B32",
  variant_sku: "",
  variant_mrp: "",
variant_sale_price: "",
  stock_quantity: 0,
  status: "active",
};

const ProductVariants = ({
  open = false,
  onClose,
  productId,
  productTitle,
  embedded = false,
}) => {
  const [variants, setVariants] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [formOpen, setFormOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  // const [galleryOpen, setGalleryOpen] = useState(false);
// const [selectedVariant, setSelectedVariant] = useState(null);
const loadVariants = async () => {
  if (!productId) return [];

  try {
    setLoading(true);
    setError("");

    const response = await getProductVariants(productId);
    const data = response.data || [];

    setVariants(data);
    return data;
  } catch (err) {
    setError(
      err.response?.data?.message || "Unable to load product variants."
    );
    return [];
  } finally {
    setLoading(false);
  }
};

useEffect(() => {
  if ((embedded || open) && productId) {
    loadVariants();
  }
}, [embedded, open, productId]);

  const handleChange = (field, value) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const openAddForm = () => {
    setEditingId(null);
    setForm(initialForm);
    setError("");
    setFormOpen(true);
  };

  const openEditForm = (variant) => {
    setEditingId(variant.id);
    setForm({
      color_name: variant.color_name || "",
      color_code: variant.color_code || "#641B32",
      variant_sku: variant.variant_sku || "",
      variant_mrp: variant.variant_mrp ?? "",
variant_sale_price: variant.variant_sale_price ?? "",
      stock_quantity: variant.stock_quantity ?? 0,
      status: variant.status || "active",
    });
    setError("");
    setFormOpen(true);
  };

const handleSave = async () => {
  setError("");

  const stock = Number(form.stock_quantity);

  if (!form.color_name.trim()) {
    setError("Please enter a colour name.");
    return;
  }

  if (!form.color_code.trim()) {
    setError("Please select a colour.");
    return;
  }

  if (!form.variant_sku.trim()) {
    setError("Please enter a variant SKU.");
    return;
  }
 const mrp = Number(form.variant_mrp);
const salePrice = Number(form.variant_sale_price);

if (!form.variant_mrp || !Number.isFinite(mrp) || mrp <= 0) {
  setError("Variant MRP must be greater than zero.");
  return;
}

if (
  !form.variant_sale_price ||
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

  if (!Number.isInteger(stock) || stock < 0) {
    setError("Stock quantity must be a non-negative whole number.");
    return;
  }

  const payload = {
    color_name: form.color_name.trim(),
    color_code: form.color_code,
    variant_sku: form.variant_sku.trim(),
    variant_mrp: mrp,
variant_sale_price: salePrice,
variant_discount_percentage: discount,
    stock_quantity: stock,
    status: form.status,
  };

  try {
    setSaving(true);

    if (editingId) {
      await updateProductVariant(editingId, payload);
    } else {
      await createProductVariant(productId, payload);
    }

    const refreshedVariants = await loadVariants();

    const savedVariant = refreshedVariants.find(
      (variant) => variant.variant_sku === payload.variant_sku
    );

    if (!savedVariant) {
      setError(
        "Variant saved, but its ID could not be retrieved. Refresh the variants list."
      );
      return;
    }

    setEditingId(savedVariant.id);
    setForm({
      color_name: savedVariant.color_name,
      color_code: savedVariant.color_code,
      variant_sku: savedVariant.variant_sku,
      variant_mrp: savedVariant.variant_mrp ?? "",
variant_sale_price: savedVariant.variant_sale_price ?? "",
      stock_quantity: savedVariant.stock_quantity,
      status: savedVariant.status,
    });

    setFormOpen(true);
  } catch (err) {
    setError(
      err.response?.data?.message || "Unable to save this variant."
    );
  } finally {
    setSaving(false);
  }
};

  const handleDelete = async (variantId) => {
    const confirmed = window.confirm(
      "Delete this variant and its associated images?"
    );

    if (!confirmed) return;

    try {
      setError("");
      await deleteProductVariant(variantId);
      await loadVariants();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to delete this variant."
      );
    }
  };
const openGallery = (variant) => {
  setSelectedVariant(variant);
  setGalleryOpen(true);
};
const handleClose = () => {
  setFormOpen(false);
  setEditingId(null);
  setForm(initialForm);
  setError("");

  if (!embedded) {
    onClose?.();
  }
};


const variantsContent = (
  <>
    {error && !formOpen && (
      <Alert severity="error" sx={{ mb: 2 }}>
        {error}
      </Alert>
    )}

    <Box className="jc-variants-toolbar">
      <Typography variant="subtitle1">
        Variants ({variants.length})
      </Typography>

      <Button
        variant="contained"
        startIcon={<Add />}
        onClick={openAddForm}
        className="jc-add-variant-btn"
      >
        Add Variant
      </Button>
    </Box>

    {loading ? (
      <Box className="jc-variants-loading">
        <CircularProgress />
      </Box>
    ) : variants.length === 0 ? (
      <Box className="jc-variants-empty">
        <Typography>No variants added yet.</Typography>
        <Typography variant="body2">
          Add a colour variant to manage its SKU and stock.
        </Typography>
      </Box>
    ) : (
      <Box sx={{ overflowX: "auto" }}>
        <Table className="jc-variants-table">
          <TableHead>
            <TableRow>
              <TableCell>Colour</TableCell>
              <TableCell>SKU</TableCell>
              <TableCell>MRP</TableCell>
              <TableCell>SALE PRICE</TableCell>
              <TableCell>Stock</TableCell>
              <TableCell>Status</TableCell>
              <TableCell align="center">Actions</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {variants.map((variant) => (
              <TableRow key={variant.id}>
                <TableCell>
                  <Box className="jc-variant-color">
                    <Box
                      className="jc-color-preview"
                      sx={{
                        backgroundColor: variant.color_code,
                      }}
                    />

                    <Box>
                      <Typography fontWeight={600}>
                        {variant.color_name}
                      </Typography>

                      <Typography variant="caption">
                        {variant.color_code}
                      </Typography>
                    </Box>
                  </Box>
                </TableCell>

                <TableCell>{variant.variant_sku}</TableCell>
                   <TableCell>
  ₹{Number(variant.variant_mrp || 0).toLocaleString("en-IN")}
</TableCell>

<TableCell>
  <strong style={{ color: "#641B32" }}>
    ₹{Number(variant.variant_sale_price || 0).toLocaleString("en-IN")}
  </strong>
</TableCell>
                <TableCell>{variant.stock_quantity}</TableCell>

                <TableCell>
                  <Chip
                    label={variant.status}
                    size="small"
                    color={
                      variant.status === "active"
                        ? "success"
                        : "default"
                    }
                  />
                </TableCell>

                <TableCell align="center">
                  <Tooltip title="Edit">
                    <IconButton
                      onClick={() => openEditForm(variant)}
                      className="jc-edit-icon"
                    >
                      <Edit />
                    </IconButton>
                  </Tooltip>

             

                  <Tooltip title="Delete">
                    <IconButton
                      onClick={() => handleDelete(variant.id)}
                      className="jc-delete-icon"
                    >
                      <Delete />
                    </IconButton>
                  </Tooltip>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Box>
    )}

    {formOpen && (
      <Box className="jc-variant-form">
        <Typography variant="h6">
          {editingId ? "Edit Variant" : "Add New Variant"}
        </Typography>

        {error && (
          <Alert severity="error" sx={{ my: 2 }}>
            {error}
          </Alert>
        )}

        <Grid container spacing={2} sx={{ mt: 0 }}>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Colour Name"
              value={form.color_name}
              onChange={(e) =>
                handleChange("color_name", e.target.value)
              }
              placeholder="Example: Red"
            />
          </Grid>


          <Grid item xs={12} sm={6}>
            <Box className="jc-color-input">
              <TextField
                fullWidth
                label="Colour Code"
                value={form.color_code}
                onChange={(e) =>
                  handleChange("color_code", e.target.value)
                }
                placeholder="#8B0000"
              />

              <input
                type="color"
                value={
                  /^#[0-9A-Fa-f]{6}$/.test(form.color_code)
                    ? form.color_code
                    : "#641B32"
                }
                onChange={(e) =>
                  handleChange("color_code", e.target.value)
                }
              />
            </Box>
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Variant SKU"
              value={form.variant_sku}
              onChange={(e) =>
                handleChange("variant_sku", e.target.value)
              }
              placeholder="Example: JC-RED-002"
            />
          </Grid>

          <Grid item xs={12} sm={6}>
  <TextField
    fullWidth
    type="number"
    label="Variant MRP (₹)"
    value={form.variant_mrp}
    onChange={(e) =>
      handleChange("variant_mrp", e.target.value)
    }
   slotProps={{
    htmlInput: {
        min: 0,
        step: 0.01
    }
}}
  />
</Grid>

<Grid item xs={12} sm={6}>
  <TextField
    fullWidth
    type="number"
    label="Variant Sale Price (₹)"
    value={form.variant_sale_price}
    onChange={(e) =>
      handleChange("variant_sale_price", e.target.value)
    }
    slotProps={{
    htmlInput: {
        min: 0,
        step: 0.01
    }
}}
  />
</Grid>

<Grid item xs={12}>
  <Typography variant="body2" color="text.secondary">
    Discount: {form.variant_mrp > 0 && form.variant_sale_price > 0
      ? `${(((Number(form.variant_mrp) - Number(form.variant_sale_price)) / Number(form.variant_mrp)) * 100).toFixed(2)}%`
      : "0%"}
  </Typography>
</Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              type="number"
              label="Stock Quantity"
              value={form.stock_quantity}
              onChange={(e) =>
                handleChange("stock_quantity", e.target.value)
              }
             slotProps={{
    htmlInput: {
        min: 0,
        step: 0.01
    }
}}
            />
          </Grid>

          <Grid item xs={12}>
            <TextField
              select
              fullWidth
              label="Status"
              value={form.status}
              onChange={(e) =>
                handleChange("status", e.target.value)
              }
            >
              <MenuItem value="active">Active</MenuItem>
              <MenuItem value="inactive">Inactive</MenuItem>
            </TextField>
          </Grid>
        </Grid>

        <Box className="jc-variant-form-actions">
          <Button
            variant="outlined"
            onClick={() => {
              setFormOpen(false);
              setError("");
            }}
          >
            Cancel
          </Button>

          <Button
            variant="contained"
            onClick={handleSave}
            disabled={saving}
            className="jc-add-variant-btn"
          >
            {saving
              ? "Saving..."
              : editingId
                ? "Update Variant"
                : "Save Variant"}
          </Button>
        </Box>
        {/* Variant Image Gallery */}
{editingId && (
  <ProductVariantGallery
    embedded
    open={true}
    productId={productId}
    variant={variants.find(
      (item) => Number(item.id) === Number(editingId)
    )}
  />
)}
      </Box>
    )}
  </>
);

return (
  <>
    {embedded ? (
      <Box className="jc-variants-embedded">
        <Typography variant="h6" sx={{ mb: 2 }}>
          Product Variants
        </Typography>

        {productTitle && (
          <Typography variant="body2" sx={{ mb: 2 }}>
            {productTitle}
          </Typography>
        )}

        {variantsContent}
      </Box>
    ) : (
      <Dialog
        open={open}
        onClose={handleClose}
        fullWidth
        maxWidth="md"
        className="jc-variants-dialog"
      >
        <DialogTitle className="jc-variants-title">
          <Box>
            <Typography variant="h6">
              Product Variants
            </Typography>

            <Typography variant="body2">
              {productTitle || "Manage product colours and stock"}
            </Typography>
          </Box>

          <IconButton onClick={handleClose}>
            <Close />
          </IconButton>
        </DialogTitle>

        <DialogContent dividers>
          {variantsContent}
        </DialogContent>

        <DialogActions>
          <Button onClick={handleClose}>Close</Button>
        </DialogActions>
      </Dialog>
    )}


  </>
);

};

export default ProductVariants;
