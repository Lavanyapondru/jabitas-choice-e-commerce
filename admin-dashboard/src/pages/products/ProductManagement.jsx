
import { useEffect, useMemo, useState } from "react";
import {
    MaterialReactTable,
    useMaterialReactTable
} from "material-react-table";

import {
    Box,
    Chip,
    IconButton,
    Tooltip
} from "@mui/material";

import {
    Refresh,
    Visibility,
     Edit
} from "@mui/icons-material";

import { getAllProducts } from "../../services/productService";
import ProductFormModal from "../../components/products/ProductFormModal";
import "./ProductManagement.css";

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
                        <div className="pm-product-cell">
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
            {
                accessorKey: "mrp",
                header: "MRP",
                Cell: ({ cell }) => (
                    <span className="pm-mrp">
                        {formatPrice(cell.getValue())}
                    </span>
                )
            },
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
                Cell: ({ cell }) => {
                    const status = cell.getValue();

                    return (
                        <span className={`pm-status ${status}`}>
                            {status}
                        </span>
                    );
                }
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
    <Tooltip title="Edit product">
        <IconButton
            onClick={() => {
                setSelectedProductId(row.original.id);
                setFormOpen(true);
            }}
            sx={{ color: "#641B32" }}
        >
            <Edit fontSize="small" />
        </IconButton>
    </Tooltip>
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
        setFormOpen(true);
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

<ProductFormModal
    open={formOpen}
    productId={selectedProductId}
    onClose={() => {
        setFormOpen(false);
        setSelectedProductId(null);
    }}
    onSaved={() => fetchProducts(true)}
/>
        </div>
    );
};

export default ProductManagement;
