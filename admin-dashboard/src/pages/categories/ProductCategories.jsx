
import { useCallback, useEffect, useMemo, useState } from "react";

import {
    getAllCategories,
    createCategory,
    updateCategory,
    deleteCategory
} from "../../services/categoryService";

import {
    Layers3,
    FolderTree,
    Folder,
    FolderOpen,
    Plus,
    Search,
    RefreshCw,
    Edit3,
    Trash2,
    ChevronRight,
    ChevronDown,
    X,
    CheckCircle2,
    AlertCircle,
    Package,
    Sparkles
} from "lucide-react";

import "./ProductCategories.css";

const initialForm = {
    categoryName: "",
    description: "",
    parentId: "",
    status: "active"
};

// Recursive category tree item
const CategoryTreeItem = ({
    category,
    categories,
    depth = 0,
    expandedIds,
    toggleExpand,
    onEdit,
    onDelete,
    onStatusChange
}) => {
    const children = categories.filter(
        (item) => Number(item.parent_id) === Number(category.id)
    );

    const hasChildren = children.length > 0;
    const isExpanded = expandedIds.includes(category.id);

    return (
        <div className="pc-tree-node">
            <div
                className={`pc-tree-row ${category.status === "inactive" ? "pc-inactive-row" : ""}`}
                style={{ "--tree-depth": depth }}
            >
                <button
                    type="button"
                    className="pc-tree-expand"
                    onClick={() => toggleExpand(category.id)}
                    disabled={!hasChildren}
                    aria-label={hasChildren ? "Expand category" : "No subcategories"}
                >
                    {hasChildren ? (
                        isExpanded ? <ChevronDown size={17} /> : <ChevronRight size={17} />
                    ) : (
                        <span className="pc-tree-dot" />
                    )}
                </button>

                <div className="pc-tree-folder">
                    {hasChildren && isExpanded ? (
                        <FolderOpen size={20} />
                    ) : (
                        <Folder size={20} />
                    )}
                </div>

                <div className="pc-tree-details">
                    <strong>{category.category_name}</strong>
                    <span>
                        Level {category.level}
                        {category.parent_name ? ` · Under ${category.parent_name}` : " · Main category"}
                    </span>
                </div>

                <span className={`pc-status ${category.status}`}>
                    {category.status}
                </span>

                <span className="pc-level-label">
                    L{category.level}
                </span>

                <div className="pc-tree-actions">
                    <button
                        type="button"
                        title="Edit category"
                        onClick={() => onEdit(category)}
                    >
                        <Edit3 size={16} />
                    </button>

                    <button
                        type="button"
                        title={category.status === "active" ? "Deactivate category" : "Activate category"}
                        onClick={() => onStatusChange(category)}
                    >
                        <CheckCircle2 size={16} />
                    </button>

                    <button
                        type="button"
                        title="Delete category"
                        className="pc-delete-action"
                        onClick={() => onDelete(category)}
                    >
                        <Trash2 size={16} />
                    </button>
                </div>
            </div>

            {hasChildren && isExpanded && (
                <div className="pc-tree-children">
                    {children.map((child) => (
                        <CategoryTreeItem
                            key={child.id}
                            category={child}
                            categories={categories}
                            depth={depth + 1}
                            expandedIds={expandedIds}
                            toggleExpand={toggleExpand}
                            onEdit={onEdit}
                            onDelete={onDelete}
                            onStatusChange={onStatusChange}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

const ProductCategories = () => {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");

    const [expandedIds, setExpandedIds] = useState([]);

    const [modalOpen, setModalOpen] = useState(false);
    const [editingCategory, setEditingCategory] = useState(null);
    const [formData, setFormData] = useState(initialForm);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [deleteTarget, setDeleteTarget] = useState(null);
const [deleting, setDeleting] = useState(false);

    // Automatically close success notification after 5 seconds
useEffect(() => {
    if (!success) return;

    const timer = setTimeout(() => {
        setSuccess("");
    }, 5000);

    return () => clearTimeout(timer);
}, [success]);

    // Fetch categories from backend
    const fetchCategories = useCallback(async () => {
        try {
            setLoading(true);
            setError("");

            const response = await getAllCategories();

            if (response.success) {
                setCategories(response.categories || []);

                // Expand all parent categories initially
                const parentIds = (response.categories || [])
                    .filter((category) =>
                        (response.categories || []).some(
                            (child) => Number(child.parent_id) === Number(category.id)
                        )
                    )
                    .map((category) => category.id);

                setExpandedIds(parentIds);
            }
        } catch (err) {
            console.error("Fetch categories error:", err);
            setError(
                err.response?.data?.message ||
                "Unable to load categories. Please check your backend connection."
            );
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchCategories();
    }, [fetchCategories]);

    // Calculate statistics from database response
    const statistics = useMemo(() => {
        const total = categories.length;
        const main = categories.filter((item) => item.parent_id === null).length;
        const sub = categories.filter((item) => item.parent_id !== null).length;
        const active = categories.filter((item) => item.status === "active").length;
        const inactive = categories.filter((item) => item.status === "inactive").length;

        return { total, main, sub, active, inactive };
    }, [categories]);

    // Search and status filtering
    const filteredCategories = useMemo(() => {
        const search = searchTerm.trim().toLowerCase();

        return categories.filter((category) => {
            const matchesSearch =
                category.category_name.toLowerCase().includes(search) ||
                (category.slug || "").toLowerCase().includes(search);

            const matchesStatus =
                statusFilter === "all" || category.status === statusFilter;

            return matchesSearch && matchesStatus;
        });
    }, [categories, searchTerm, statusFilter]);

    const filteredIds = useMemo(
        () => new Set(filteredCategories.map((item) => Number(item.id))),
        [filteredCategories]
    );

    // Build visible hierarchy while preserving matching descendants
    const visibleCategories = useMemo(() => {
        return filteredCategories.filter((category) => {
            let parentId = category.parent_id;

            while (parentId !== null) {
                const parent = categories.find(
                    (item) => Number(item.id) === Number(parentId)
                );

                if (!parent) break;

                if (!filteredIds.has(Number(parent.id))) {
                    return false;
                }

                parentId = parent.parent_id;
            }

            return true;
        });
    }, [filteredCategories, categories, filteredIds]);

    const toggleExpand = (id) => {
        setExpandedIds((previous) =>
            previous.includes(id)
                ? previous.filter((item) => item !== id)
                : [...previous, id]
        );
    };

    const openAddModal = (parent = null) => {
        setEditingCategory(null);

        setFormData({
            ...initialForm,
            parentId: parent ? String(parent.id) : ""
        });

        setError("");
        setModalOpen(true);
    };

    const openEditModal = (category) => {
        setEditingCategory(category);

        setFormData({
            categoryName: category.category_name,
            description: category.description || "",
            parentId: category.parent_id ? String(category.parent_id) : "",
            status: category.status
        });

        setError("");
        setModalOpen(true);
    };

    const closeModal = () => {
        if (saving) return;

        setModalOpen(false);
        setEditingCategory(null);
        setFormData(initialForm);
    };

    const handleInputChange = (event) => {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value
        }));
    };

    // Save new or edited category
    const handleSubmit = async (event) => {
        event.preventDefault();

        if (!formData.categoryName.trim()) {
            setError("Please enter a category name.");
            return;
        }

        const payload = {
            categoryName: formData.categoryName.trim(),
            description: formData.description.trim(),
            parentId: formData.parentId || null,
            status: formData.status
        };

        try {
            setSaving(true);
            setError("");

            if (editingCategory) {
                await updateCategory(editingCategory.id, payload);
                setSuccess("Category updated successfully.");
            } else {
                await createCategory(payload);
                setSuccess("Category created successfully.");
            }

            setModalOpen(false);
            setEditingCategory(null);
            setFormData(initialForm);

            await fetchCategories();

        } catch (err) {
            console.error("Save category error:", err);

            setError(
                err.response?.data?.message ||
                "Unable to save category. Please try again."
            );
        } finally {
            setSaving(false);
        }
    };

    // Delete category
 
const handleDelete = (category) => {
    setError("");
    setDeleteTarget(category);
};

const confirmDelete = async () => {
    if (!deleteTarget) return;

    try {
        setDeleting(true);
        setError("");

        await deleteCategory(deleteTarget.id);

        setSuccess("Category deleted successfully.");
        setDeleteTarget(null);

        await fetchCategories();

    } catch (err) {
        setError(
            err.response?.data?.message ||
            "Unable to delete category."
        );
    } finally {
        setDeleting(false);
    }
};

    // Activate or deactivate category
    const handleStatusChange = async (category) => {
        const newStatus =
            category.status === "active" ? "inactive" : "active";

        try {
            setError("");
            setSuccess("");

            await updateCategory(category.id, {
                categoryName: category.category_name,
                description: category.description || "",
                status: newStatus
            });

            setSuccess(`Category ${newStatus} successfully.`);
            await fetchCategories();

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to update category status."
            );
        }
    };

    const rootCategories = visibleCategories.filter(
        (category) => category.parent_id === null
    );

    // Eligible parent categories: active and below level 3
    const availableParents = categories.filter((category) => {
        if (category.status !== "active" || Number(category.level) >= 3) {
            return false;
        }

        if (!editingCategory) return true;

        if (Number(category.id) === Number(editingCategory.id)) {
            return false;
        }

        return !isDescendant(category.id, editingCategory.id, categories);
    });

    return (
        <div className="pc-page">

            {/* PAGE HEADER */}
            <div className="pc-page-header">
                <div>
                    <span className="pc-overline">
                        JABITA'S CHOICE / CATALOGUE
                    </span>

                    <h1>Product Categories</h1>

                    <p>
                        Organize your collections with a beautiful category hierarchy.
                    </p>
                </div>

                <button
                    type="button"
                    className="pc-primary-button"
                    onClick={() => openAddModal()}
                >
                    <Plus size={18} />
                    Add Main Category
                </button>
                
            </div>

            {/* ALERTS */}
       
{/* PREMIUM TOAST NOTIFICATIONS */}
<div className="pc-toast-container">
    {success && (
        <div className="pc-toast pc-toast-success">
            <div className="pc-toast-icon">
                <CheckCircle2 size={21} />
            </div>

            <div className="pc-toast-content">
                <strong>Success!</strong>
                <span>{success}</span>
            </div>

            <button
                type="button"
                className="pc-toast-close"
                onClick={() => setSuccess("")}
                aria-label="Close notification"
            >
                <X size={17} />
            </button>

            <div className="pc-toast-progress" />
        </div>
    )}

    {error && !modalOpen && (
        <div className="pc-toast pc-toast-error">
            <div className="pc-toast-icon">
                <AlertCircle size={21} />
            </div>

            <div className="pc-toast-content">
                <strong>Something went wrong</strong>
                <span>{error}</span>
            </div>

            <button
                type="button"
                className="pc-toast-close"
                onClick={() => setError("")}
                aria-label="Close notification"
            >
                <X size={17} />
            </button>
        </div>
    )}
</div>


           
{success && (
    <div className="pc-alert pc-alert-success">
        <CheckCircle2 size={18} />
        {success}
        <button onClick={() => setSuccess("")} aria-label="Dismiss success">
            <X size={16} />
        </button>
        onClick={() => onDelete(category)}
    </div>
)}


            {/* STATISTICS */}
            <div className="pc-stats-grid">

                <div className="pc-stat-card pc-stat-primary">
                    <div className="pc-stat-icon">
                        <Layers3 size={23} />
                    </div>
                    <span>Total Categories</span>
                    <h2>{loading ? "—" : statistics.total}</h2>
                    <small>All category levels</small>
                </div>

                <div className="pc-stat-card">
                    <div className="pc-stat-icon">
                        <FolderTree size={23} />
                    </div>
                    <span>Main Categories</span>
                    <h2>{loading ? "—" : statistics.main}</h2>
                    <small>Top-level collections</small>
                </div>

                <div className="pc-stat-card">
                    <div className="pc-stat-icon">
                        <Folder size={23} />
                    </div>
                    <span>Subcategories</span>
                    <h2>{loading ? "—" : statistics.sub}</h2>
                    <small>Level 2 and Level 3</small>
                </div>

                <div className="pc-stat-card">
                    <div className="pc-stat-icon">
                        <CheckCircle2 size={23} />
                    </div>
                    <span>Active Categories</span>
                    <h2>{loading ? "—" : statistics.active}</h2>
                    <small>{statistics.inactive} inactive categories</small>
                </div>

            </div>

            {/* CATEGORY MANAGEMENT */}
            <div className="pc-management-card">

                <div className="pc-management-header">
                    <div>
                        <h2>
                            <Sparkles size={19} />
                            Category Hierarchy
                        </h2>
                        <p>Manage your main categories and nested collections.</p>
                    </div>

                    <button
                        type="button"
                        className="pc-refresh-button"
                        onClick={fetchCategories}
                        disabled={loading}
                    >
                        <RefreshCw size={16} className={loading ? "pc-spinning" : ""} />
                        Refresh
                    </button>
                </div>

                {/* TOOLBAR */}
                <div className="pc-toolbar">

                    <div className="pc-search">
                        <Search size={17} />
                        <input
                            type="text"
                            placeholder="Search category name or slug..."
                            value={searchTerm}
                            onChange={(event) => setSearchTerm(event.target.value)}
                        />
                    </div>

                    <select
                        value={statusFilter}
                        onChange={(event) => setStatusFilter(event.target.value)}
                        className="pc-filter-select"
                    >
                        <option value="all">All Status</option>
                        <option value="active">Active</option>
                        <option value="inactive">Inactive</option>
                    </select>

                    <button
                        type="button"
                        className="pc-add-secondary"
                        onClick={() => openAddModal()}
                    >
                        <Plus size={16} />
                        Add Category
                    </button>

                </div>

                {/* TREE HEADER */}
                <div className="pc-tree-header">
                    <span>Category Name</span>
                    <span>Status</span>
                    <span>Level</span>
                    <span>Actions</span>
                </div>

                {/* TREE CONTENT */}
                <div className="pc-tree-content">

                    {loading ? (
                        <div className="pc-loading">
                            <div className="pc-loading-spinner" />
                            <p>Loading your categories...</p>
                        </div>
                    ) : rootCategories.length > 0 ? (
                        rootCategories.map((category) => (
                            <CategoryTreeItem
                                key={category.id}
                                category={category}
                                categories={visibleCategories}
                                expandedIds={expandedIds}
                                toggleExpand={toggleExpand}
                                onEdit={openEditModal}
                                onDelete={handleDelete}
                                onStatusChange={handleStatusChange}
                            />
                        ))
                    ) : (
                        <div className="pc-empty-state">
                            <div className="pc-empty-icon">
                                <FolderTree size={35} />
                            </div>

                            <h3>No categories found</h3>

                            <p>
                                {searchTerm
                                    ? "Try another search term."
                                    : "Start organizing your store by creating your first category."}
                            </p>

                            {!searchTerm && (
                                <button
                                    type="button"
                                    className="pc-primary-button"
                                    onClick={() => openAddModal()}
                                >
                                    <Plus size={17} />
                                    Create First Category
                                </button>
                            )}
                        </div>
                    )}

                </div>

                <div className="pc-management-footer">
                    <span>
                        Showing {visibleCategories.length} of {categories.length} categories
                    </span>

                    <span>
                        Maximum hierarchy: 3 levels
                    </span>
                </div>

            </div>

            {/* ADD / EDIT MODAL */}
            {modalOpen && (
                <div className="pc-modal-overlay" onMouseDown={closeModal}>
                    <div
                        className="pc-modal"
                        onMouseDown={(event) => event.stopPropagation()}
                    >
                        <div className="pc-modal-header">
                            <div>
                                <span className="pc-overline">
                                    CATEGORY MANAGEMENT
                                </span>

                                <h2>
                                    {editingCategory ? "Edit Category" : "Create Category"}
                                </h2>

                                <p>
                                    {editingCategory
                                        ? "Update your category information."
                                        : "Add a new collection to your store."}
                                </p>
                            </div>

                            <button
                                type="button"
                                className="pc-modal-close"
                                onClick={closeModal}
                                disabled={saving}
                                aria-label="Close modal"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit}>

                            {error && (
                                <div className="pc-alert pc-alert-error">
                                    <AlertCircle size={17} />
                                    {error}
                                </div>
                            )}

                            <div className="pc-form-group">
                                <label>Category Name *</label>

                                <input
                                    type="text"
                                    name="categoryName"
                                    placeholder="Example: Pattu Sarees"
                                    value={formData.categoryName}
                                    onChange={handleInputChange}
                                    maxLength={150}
                                    required
                                />
                            </div>

                            <div className="pc-form-group">
                                <label>Parent Category</label>

                                <select
                                    name="parentId"
                                    value={formData.parentId}
                                    onChange={handleInputChange}
                                >
                                    <option value="">None — Main Category</option>

                                    {availableParents.map((parent) => (
                                        <option key={parent.id} value={parent.id}>
                                            {"— ".repeat(Number(parent.level))}
                                            {parent.category_name} (Level {parent.level})
                                        </option>
                                    ))}
                                </select>

                                <small>
                                    Select a parent to create a subcategory. Maximum three levels.
                                </small>
                            </div>

                            <div className="pc-form-group">
                                <label>Description</label>

                                <textarea
                                    name="description"
                                    rows="3"
                                    placeholder="Write a short category description..."
                                    value={formData.description}
                                    onChange={handleInputChange}
                                />
                            </div>

                            <div className="pc-form-group">
                                <label>Category Status</label>

                                <select
                                    name="status"
                                    value={formData.status}
                                    onChange={handleInputChange}
                                >
                                    <option value="active">Active</option>
                                    <option value="inactive">Inactive</option>
                                </select>
                            </div>

                            <div className="pc-modal-actions">
                                <button
                                    type="button"
                                    className="pc-cancel-button"
                                    onClick={closeModal}
                                    disabled={saving}
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="pc-primary-button"
                                    disabled={saving}
                                >
                                    {saving ? "Saving..." : editingCategory ? "Save Changes" : "Create Category"}
                                </button>
                            </div>

                        </form>
                    </div>
                </div>
            )}

        
        
{/* DELETE CONFIRMATION MODAL */}
{deleteTarget && (
    <div
        className="pc-delete-overlay"
        onMouseDown={() => {
            if (!deleting) setDeleteTarget(null);
        }}
    >
        <div
            className="pc-delete-modal"
            onMouseDown={(event) => event.stopPropagation()}
        >
            <div className="pc-delete-icon">
                <Trash2 size={29} />
            </div>

            <span className="pc-delete-label">
                CATEGORY MANAGEMENT
            </span>

            <h2>Delete Category?</h2>

            <p>
                Are you sure you want to delete
                <strong> "{deleteTarget.category_name}"</strong>?
            </p>

            <div className="pc-delete-warning">
                <AlertCircle size={17} />
                <span>
                    This action cannot be undone.
                    Categories with subcategories cannot be deleted.
                </span>
            </div>

            <div className="pc-delete-buttons">
                <button
                    type="button"
                    className="pc-delete-cancel"
                    onClick={() => setDeleteTarget(null)}
                    disabled={deleting}
                >
                    Cancel
                </button>

                <button
                    type="button"
                    className="pc-delete-confirm"
                    onClick={confirmDelete}
                    disabled={deleting}
                >
                    <Trash2 size={16} />
                    {deleting ? "Deleting..." : "Delete Category"}
                </button>
            </div>
        </div>
    </div>
)}

        </div>
    );
};


// Check whether a possible parent is already inside a category's subtree
function isDescendant(possibleParentId, categoryId, categories) {
    let current = categories.find(
        (item) => Number(item.id) === Number(possibleParentId)
    );

    while (current?.parent_id !== null && current?.parent_id !== undefined) {
        if (Number(current.parent_id) === Number(categoryId)) {
            return true;
        }

        current = categories.find(
            (item) => Number(item.id) === Number(current.parent_id)
        );
    }

    return false;
}

export default ProductCategories;
