import { useEffect, useMemo, useState } from "react";

import {
    MaterialReactTable,
    useMaterialReactTable
} from "material-react-table";

import {
    Box,
    IconButton,
    Tooltip,
    Switch,
    FormControlLabel,
} from "@mui/material";

import {
    Refresh,
    Visibility,
    Edit,
} from "@mui/icons-material";

import {
    getAllProducts,
    getProductById,
    updateProduct,
} from "../../services/productService";

import AddProduct from "../../components/products/AddProduct/AddProduct";
import ProductView from "../../components/products/ProductView/ProductView";

import "./ProductManagement.css";


const getImageUrl = (imagePath) => {
    if (!imagePath) return null;

    if (/^https?:\/\//i.test(imagePath)) {
        return imagePath;
    }

    const apiUrl =
        import.meta.env.VITE_API_URL || "http://localhost:4000/api";

    const serverUrl = apiUrl.replace(/\/api\/?$/, "");

    const filename = imagePath.split("/").pop();

    return `${serverUrl}/uploads/products/${filename}`;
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
    const [selectedProductId, setSelectedProductId] = useState(null);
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

        console.log("Products API Response:", response);

        if (response?.success && Array.isArray(response.data)) {
            setProducts(response.data);
        } else {
            setProducts([]);
            setError(
                response?.message || "Unable to retrieve products."
            );
        }

    } catch (err) {
        console.error("Fetch Products Error:", err);

        setProducts([]);

        setError(
            err.response?.data?.message ||
            err.message ||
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

const handleViewProduct = (product) => {
    setViewingProduct(product);
};


const columns = useMemo(
    () => [
        {
            accessorKey: "product_title",
            header: "PRODUCT",
            size: 260,
            Cell: ({ row }) => {
                const product = row.original;
                const imageUrl = getImageUrl(product.primary_image);

                return (
                    <div className="pm-product-cell">
                        <div className="pm-product-image">
                            {imageUrl ? (
                                <img src={imageUrl} alt={product.product_title} />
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
            },
        },
        {
            accessorKey: "category_name",
            header: "CATEGORY",
            Cell: ({ cell }) => cell.getValue() || "Unassigned",
        },
        // {
        //     accessorKey: "mrp",
        //     header: "MRP",
        //     Cell: ({ cell }) => formatPrice(cell.getValue()),
        // },
        {
            accessorKey: "discount_percentage",
            header: "DISCOUNT",
            Cell: ({ cell }) => `${Number(cell.getValue() || 0)}%`,
        },
        {
            accessorKey: "sale_price",
            header: "SALE PRICE",
            Cell: ({ cell }) => (
                <strong className="pm-sale-price">
                    {formatPrice(cell.getValue())}
                </strong>
            ),
        },
        {
            accessorKey: "total_variants",
            header: "VARIANTS",
            Cell: ({ cell }) => cell.getValue() ?? 0,
        },
        {
            accessorKey: "total_images",
            header: "IMAGES",
            Cell: ({ cell }) => cell.getValue() ?? 0,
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
                            />
                        }
                        label={product.status}
                    />
                );
            },
        },
    ],
    [statusUpdatingId]
);

    const table = useMaterialReactTable({
        columns,
        data: filteredProducts,
        state: {
            isLoading: loading,
            showProgressBars: refreshing
        },
        muiTableBodyRowProps: ({ row }) => ({
    onClick: () => handleViewProduct(row.original),
    sx: {
        cursor: "pointer",
        transition: "background-color 0.2s ease",

        "&:hover": {
            backgroundColor: "#FFF5E8 !important"
        }
    }
}),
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
        onClick={(event) => {
            event.stopPropagation();
            handleViewProduct(row.original);
        }}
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

        renderEmptyRowsFallback: () => (
            <div className="pm-empty-state">
                <h3>No products found</h3>
                <p>Try changing your search or status filter.</p>
            </div>
        )
    });

    // ==================================
// FULL PAGE PRODUCT VIEW
// ==================================
if (viewingProduct) {
    return (
        <ProductView
            key={viewingProduct.id}
            productId={viewingProduct.id}
            initialProduct={viewingProduct}
            onBack={() => setViewingProduct(null)}
        />
    );
}

// ==================================
// ADD / EDIT PRODUCT PAGE
// ==================================
if (showAddProduct) {
    return (
        <AddProduct
            productId={selectedProductId}
            onClose={() => {
                setShowAddProduct(false);
                setSelectedProductId(null);
            }}
            onSaved={async () => {
                await fetchProducts(true);
            }}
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







        </div>
    );
};

export default ProductManagement;
