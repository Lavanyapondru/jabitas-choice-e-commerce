
import { useEffect, useMemo, useState } from "react";
import {
    MaterialReactTable,
    useMaterialReactTable
} from "material-react-table";

import {
  Box,
  Button,
  IconButton,
  Tooltip,
  Switch,
  FormControlLabel,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography,
  Divider,
} from "@mui/material";

import {
  Refresh,
  Visibility,
  Edit,
  Close,
} from "@mui/icons-material";

import {
  getAllProducts,
  getProductById,
  updateProduct,
} from "../../services/productService";
// import ProductFormModal from "../../components/products/ProductFormModal";
import ProductVariants from "../../components/products/ProductVariants";
// import { Button } from "@mui/material";
import "./ProductManagement.css";
import AddProduct from "../../components/products/AddProduct/AddProduct";
const getImageUrl = (imagePath) => {
    if (!imagePath) return null;

    const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:4000/api";
    const serverUrl = apiUrl.replace(/\/api\/?$/, "");

    return `${serverUrl}/uploads/${imagePath}`;
};

const formatPrice = (price) => {
    return Number(price || 0).toLocaleString("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 2
    });
};

const ProductManagement = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState("");
    const [searchText, setSearchText] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const [formOpen, setFormOpen] = useState(false);
    const [selectedProductId, setSelectedProductId] = useState(null);
    const [variantsOpen, setVariantsOpen] = useState(false);
const [selectedProduct, setSelectedProduct] = useState(null);
const [showAddProduct, setShowAddProduct] = useState(false);
const [viewingProduct, setViewingProduct] = useState(null);
const [statusUpdatingId, setStatusUpdatingId] = useState(null);
    const fetchProducts = async (showRefresh = false) => {
        try {
            if (showRefresh) {
                setRefreshing(true);
            } else {
                setLoading(true);
            }

            setError("");

            const response = await getAllProducts();

            if (response.success) {
                setProducts(response.data || []);
            } else {
                setError(response.message || "Unable to retrieve products.");
            }
        } catch (err) {
            console.error("Fetch Products Error:", err);

            setError(
                err.response?.data?.message ||
                "Unable to load products. Please check your server connection."
            );
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const totalProducts = products.length;

    const activeProducts = products.filter(
        (product) => product.status === "active"
    ).length;

    const draftProducts = products.filter(
        (product) => product.status === "draft"
    ).length;

    const inactiveProducts = products.filter(
        (product) => product.status === "inactive"
    ).length;

    const filteredProducts = useMemo(() => {
        return products.filter((product) => {
            const search = searchText.toLowerCase().trim();

            const matchesSearch =
                product.product_title?.toLowerCase().includes(search) ||
                product.product_code?.toLowerCase().includes(search) ||
                product.category_name?.toLowerCase().includes(search);

            const matchesStatus =
                statusFilter === "all" ||
                product.status === statusFilter;

            return matchesSearch && matchesStatus;
        });
    }, [products, searchText, statusFilter]);
const handleStatusToggle = async (product) => {
  const newStatus =
    product.status === "active" ? "inactive" : "active";

  try {
    setStatusUpdatingId(product.id);

    const response = await getProductById(product.id);

    // Your GET by ID API returns { success, message, data }
    const current = response.data;

const payload = {
  category_id: current.category_id,
  product_title: current.product_title,
  product_code: current.product_code,
  description: current.description || "",

  pricing_mode: current.pricing_mode,

  mrp: Number(current.mrp),
  sale_price: Number(current.sale_price),
  discount_percentage: Number(current.discount_percentage || 0),

  is_bestseller: Boolean(current.is_bestseller),
  is_buy_one_get_one: Boolean(current.is_buy_one_get_one),
  is_featured: Boolean(current.is_featured),
  is_new_arrival: Boolean(current.is_new_arrival),

  status: newStatus,
};

    await updateProduct(product.id, payload);

    await fetchProducts(true);

  } catch (error) {
    console.error("Status update error:", error.response?.data || error);

    alert(
      error.response?.data?.message ||
      "Unable to update product status."
    );
  } finally {
    setStatusUpdatingId(null);
  }
};

    const columns = useMemo(
        () => [
            {
                accessorKey: "product_title",
                header: "PRODUCT",
                size: 280,
            Cell: ({ row }) => {
  const product = row.original;
  const imageUrl = getImageUrl(product.primary_image);

  return (
    <div
      className="pm-product-cell pm-product-clickable"
      role="button"
      tabIndex={0}
      onClick={() => setViewingProduct(product)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setViewingProduct(product);
        }
      }}
      title="View product details"
    >
      <div className="pm-product-image">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={product.product_title}
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        ) : (
          <span>JC</span>
        )}
      </div>

      <div className="pm-product-info">
        <strong>{product.product_title}</strong>
        <span>{product.product_code}</span>
      </div>
    </div>
  );
}
            },
            {
                accessorKey: "category_name",
                header: "CATEGORY",
                Cell: ({ cell }) => (
                    <span className="pm-category-name">
                        {cell.getValue() || "Unassigned"}
                    </span>
                )
            },
            // {
            //     accessorKey: "mrp",
            //     header: "MRP",
            //     Cell: ({ cell }) => (
            //         <span className="pm-mrp">
            //             {formatPrice(cell.getValue())}
            //         </span>
            //     )
            // },
            {
                accessorKey: "discount_percentage",
                header: "DISCOUNT",
                Cell: ({ cell }) => (
                    <span className="pm-discount">
                        {Number(cell.getValue() || 0)}%
                    </span>
                )
            },
            {
                accessorKey: "sale_price",
                header: "SALE PRICE",
                Cell: ({ cell }) => (
                    <strong className="pm-sale-price">
                        {formatPrice(cell.getValue())}
                    </strong>
                )
            },
            {
                accessorKey: "total_variants",
                header: "VARIANTS",
                Cell: ({ cell }) => (
                    <span className="pm-count">
                        {cell.getValue() ?? 0}
                    </span>
                )
            },
            {
                accessorKey: "total_images",
                header: "IMAGES",
                Cell: ({ cell }) => (
                    <span className="pm-count">
                        {cell.getValue() ?? 0}
                    </span>
                )
            },
          {
  accessorKey: "status",
  header: "STATUS",
  Cell: ({ row }) => {
    const product = row.original;
    const isActive = product.status === "active";
    const isDraft = product.status === "draft";

    return (
      <FormControlLabel
        sx={{ m: 0 }}
        control={
          <Switch
            checked={isActive}
            disabled={
              isDraft ||
              statusUpdatingId === product.id
            }
            onChange={() => handleStatusToggle(product)}
            sx={{
              "& .MuiSwitch-switchBase.Mui-checked": {
                color: "#641B32",
              },
              "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
                backgroundColor: "#8E2945",
              },
            }}
          />
        }
        label={
          <span className={`pm-status ${product.status}`}>
            {isDraft ? "Draft" : isActive ? "Active" : "Inactive"}
          </span>
        }
      />
    );
  },
}
        ],
        []
    );

    const table = useMaterialReactTable({
        columns,
        data: filteredProducts,
        state: {
            isLoading: loading,
            showProgressBars: refreshing
        },
        enableColumnActions: true,
        enableColumnFilters: true,
        enableSorting: true,
        enablePagination: true,
        enableGlobalFilter: false,
        enableDensityToggle: false,
        enableFullScreenToggle: false,
        enableColumnPinning: true,
        enableRowActions: true,
positionActionsColumn: "last",

renderRowActions: ({ row }) => (
  <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>

    <Tooltip title="Edit Product">
      <IconButton
        size="small"
        sx={{ color: "#8E2945" }}
        onClick={() => {
          setViewingProduct(null);
          setSelectedProductId(row.original.id);
          setShowAddProduct(true);
        }}
      >
        <Edit />
      </IconButton>
    </Tooltip>

    <Tooltip title="View Product">
      <IconButton
        size="small"
        sx={{ color: "#641B32" }}
        onClick={() => setViewingProduct(row.original)}
      >
        <Visibility />
      </IconButton>
    </Tooltip>

    {/* <Button
      size="small"
      onClick={() => {
        setSelectedProduct(row.original);
        setVariantsOpen(true);
      }}
      sx={{ color: "#8E2945" }}
    >
      Variants
    </Button> */}

  </Box>
),
        initialState: {
            density: "comfortable",
            pagination: {
                pageIndex: 0,
                pageSize: 10
            }
        },
        muiTablePaperProps: {
            elevation: 0,
            sx: {
                borderRadius: "0 0 14px 14px",
                overflow: "hidden"
            }
        },
        muiTableHeadCellProps: {
            sx: {
                backgroundColor: "#F8F0E5",
                color: "#641B32",
                fontWeight: 800,
                fontSize: "11px"
            }
        },
        muiTableBodyCellProps: {
            sx: {
                color: "#45202B",
                fontSize: "12px",
                padding: "14px 12px"
            }
        },
        muiTableBodyRowProps: {
            sx: {
                "&:hover": {
                    backgroundColor: "#FFF9EF !important"
                }
            }
        },
        renderEmptyRowsFallback: () => (
            <div className="pm-empty-state">
                <h3>No products found</h3>
                <p>Try changing your search or status filter.</p>
            </div>
        )
    });

    if (showAddProduct) {
    return (
        <AddProduct
            productId={selectedProductId}
            onClose={() => {
                setShowAddProduct(false);
                setSelectedProductId(null);
            }}
            onSaved={() => fetchProducts(true)}
        />
    );
}
    return (
        <div className="pm-page">

            {/* PAGE HEADER */}
            <div className="pm-page-header">
                <div>
                    <span className="pm-overline">
                        JABITA'S CHOICE / CATALOGUE
                    </span>

                    <h1>Product Management</h1>

                    <p>
                        Manage your product catalogue, pricing and inventory.
                    </p>
                </div>

<button
    className="pm-add-button"
    onClick={() => {
        setSelectedProductId(null);
        setShowAddProduct(true);
    }}
>
    + Add Product
</button>
            </div>

            {/* STATISTICS */}
            <div className="pm-stats-grid">

                <div className="pm-stat-card pm-stat-primary">
                    <span>Total Products</span>
                    <h2>{totalProducts}</h2>
                    <small>Products in catalogue</small>
                    <span className="pm-card-accent"></span>
                </div>

                <div className="pm-stat-card">
                    <span>Active Products</span>
                    <h2>{activeProducts}</h2>
                    <small>Currently active</small>
                    <span className="pm-card-accent"></span>
                </div>

                <div className="pm-stat-card">
                    <span>Draft Products</span>
                    <h2>{draftProducts}</h2>
                    <small>Not yet published</small>
                    <span className="pm-card-accent"></span>
                </div>

                <div className="pm-stat-card">
                    <span>Inactive Products</span>
                    <h2>{inactiveProducts}</h2>
                    <small>Currently inactive</small>
                    <span className="pm-card-accent"></span>
                </div>

            </div>

            {/* ERROR */}
            {error && (
                <div className="pm-error">
                    {error}
                    <button onClick={() => fetchProducts()}>
                        Retry
                    </button>
                </div>
            )}

            {/* PRODUCT TABLE */}
            <div className="pm-management-card">

                <div className="pm-management-header">
                    <div>
                        <h2>Product Catalogue</h2>
                        <p>
                            View and manage all your store products.
                        </p>
                    </div>

                    <Tooltip title="Refresh products">
                        <IconButton
                            onClick={() => fetchProducts(true)}
                            disabled={refreshing}
                            sx={{ color: "#641B32" }}
                        >
                            <Refresh
                                className={refreshing ? "pm-spin" : ""}
                            />
                        </IconButton>
                    </Tooltip>
                </div>

                {/* SEARCH AND FILTER */}
                <div className="pm-toolbar">

                    <div className="pm-search">
                        <span>⌕</span>
                        <input
                            type="text"
                            placeholder="Search product, code or category..."
                            value={searchText}
                            onChange={(e) => setSearchText(e.target.value)}
                        />
                    </div>

                    <select
                        className="pm-filter"
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                    >
                        <option value="all">All Status</option>
                        <option value="active">Active</option>
                        <option value="draft">Draft</option>
                        <option value="inactive">Inactive</option>
                    </select>

                </div>

                <div className="pm-table-wrapper">
                    <MaterialReactTable table={table} />
                </div>

                <div className="pm-footer">
                    <span>
                        Showing {filteredProducts.length} of {totalProducts} products
                    </span>

                    <span>Jabita's Choice Catalogue</span>
                </div>

            </div>

{showAddProduct && (
  <AddProduct
    productId={selectedProductId}
    onClose={() => {
      setShowAddProduct(false);
      setSelectedProductId(null);
    }}
    onSaved={() => fetchProducts(true)}
  />
)}

    <ProductVariants
      open={variantsOpen}
      onClose={() => {
        setVariantsOpen(false);
        setSelectedProduct(null);
      }}
      productId={selectedProduct?.id}
      productTitle={selectedProduct?.product_title}
    />

<Dialog
  open={Boolean(viewingProduct)}
  onClose={() => setViewingProduct(null)}
  fullWidth
  maxWidth="md"
  className="product-details-dialog"
  PaperProps={{
    className: "product-details-paper"
  }}
>
  {viewingProduct && (
    <>
      {/* HEADER */}
      <DialogTitle className="product-details-header">
        <Box>
          <Typography className="product-details-overline">
            JABITA'S CHOICE / CATALOGUE
          </Typography>
          <Typography className="product-details-heading">
            Product Details
          </Typography>
        </Box>

        <IconButton
          onClick={() => setViewingProduct(null)}
          className="product-details-close-icon"
        >
          <Close />
        </IconButton>
      </DialogTitle>

      {/* CONTENT */}
      <DialogContent className="product-details-content">

        <Box className="product-details-main">

          {/* PRODUCT IMAGE */}
          <Box className="product-details-image-wrapper">
            {viewingProduct.primary_image ? (
              <img
                src={getImageUrl(viewingProduct.primary_image)}
                alt={viewingProduct.product_title}
                className="product-details-image"
              />
            ) : (
              <Typography>No image available</Typography>
            )}
          </Box>

          {/* PRODUCT INFORMATION */}
          <Box className="product-details-info">

            <Typography className="product-details-title">
              {viewingProduct.product_title}
            </Typography>

            <Typography className="product-details-code">
              Product Code: {viewingProduct.product_code}
            </Typography>

            <Box className="product-details-category">
              <span>Category</span>
              <strong>
                {viewingProduct.category_name || "Unassigned"}
              </strong>
            </Box>

            {/* PRICING */}
            <Box className="product-details-pricing">

              <Box className="product-price-item">
                <span>MRP</span>
                <strong>{formatPrice(viewingProduct.mrp)}</strong>
              </Box>

              <Box className="product-price-item">
                <span>Discount</span>
                <strong>
                  {viewingProduct.discount_percentage}%
                </strong>
              </Box>

              <Box className="product-price-item product-sale-price">
                <span>Sale Price</span>
                <strong>
                  {formatPrice(viewingProduct.sale_price)}
                </strong>
              </Box>

            </Box>

            {/* COUNTS */}
            <Box className="product-details-stats">
              <Box>
                <strong>{viewingProduct.total_variants ?? 0}</strong>
                <span>Variants</span>
              </Box>

              <Box>
                <strong>{viewingProduct.total_images ?? 0}</strong>
                <span>Images</span>
              </Box>
            </Box>

            {/* STATUS */}
            <Box className="product-details-status">
              <span>Status</span>
              <span
                className={`product-status-badge ${viewingProduct.status}`}
              >
                {viewingProduct.status}
              </span>
            </Box>

          </Box>
        </Box>

        {/* DESCRIPTION */}
        <Box className="product-details-description">
          <Typography className="product-description-heading">
            Description
          </Typography>

          <Typography className="product-description-text">
            {viewingProduct.description || "No description available."}
          </Typography>
        </Box>

      </DialogContent>

      {/* FOOTER */}
      <DialogActions className="product-details-footer">

        <Button
          onClick={() => setViewingProduct(null)}
          className="product-details-close-btn"
        >
          Close
        </Button>

        <Button
          variant="contained"
          className="product-details-edit-btn"
          startIcon={<Edit />}
          onClick={() => {
            const id = viewingProduct.id;

            setViewingProduct(null);
            setSelectedProductId(id);
            setShowAddProduct(true);
          }}
        >
          Edit Product
        </Button>

      </DialogActions>
    </>
  )}
</Dialog>

        </div>
    );
};

export default ProductManagement;
