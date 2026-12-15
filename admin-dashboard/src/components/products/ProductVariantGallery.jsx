
import { useEffect, useRef, useState } from "react";
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Tooltip,
  Typography,
} from "@mui/material";

import {
  Close,
  Delete,
  Star,
  StarBorder,
  PhotoLibrary,
  ArrowUpward,
  ArrowDownward,
  CloudUpload,
} from "@mui/icons-material";

import {
  getVariantImages,
  uploadVariantImages,
  deleteVariantImage,
  setPrimaryVariantImage,
  reorderVariantImages,
} from "../../services/productImageService";

const MAX_IMAGES = 5;

const getImageUrl = (imagePath) => {
  if (!imagePath) return "";

  const apiUrl =
    import.meta.env.VITE_API_URL || "http://localhost:4000/api";

  const serverUrl = apiUrl.replace(/\/api\/?$/, "");

  return `${serverUrl}/uploads/${imagePath}`;
};

const ProductVariantGallery = ({
  open,
  onClose,
  productId,
  variant,
  embedded = false,
}) => {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState("");

  const fileInputRef = useRef(null);

  const loadImages = async () => {
    if (!productId || !variant?.id) return;

    try {
      setLoading(true);
      setError("");

      const response = await getVariantImages(productId, variant.id);

      setImages(response.data || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load variant images."
      );
    } finally {
      setLoading(false);
    }
  };

useEffect(() => {
  if ((open || embedded) && productId && variant?.id) {
    loadImages();
  }
}, [open, embedded, productId, variant?.id]);

  const handleUpload = async (event) => {
    const selectedFiles = Array.from(event.target.files || []);
    console.log("Selected files:", selectedFiles);
    console.log("Number of files:", selectedFiles.length);

    if (!selectedFiles.length) return;

    const remainingSlots = MAX_IMAGES - images.length;

    if (selectedFiles.length > remainingSlots) {
      setError(
        `You can upload only ${remainingSlots} more image(s). Maximum is ${MAX_IMAGES} per variant.`
      );
      event.target.value = "";
      return;
    }

    const invalidFile = selectedFiles.find(
      (file) =>
        !["image/jpeg", "image/png", "image/webp"].includes(file.type) ||
        file.size > 5 * 1024 * 1024
    );

    if (invalidFile) {
      setError(
        "Only JPG, PNG, and WEBP images up to 5MB each are allowed."
      );
      event.target.value = "";
      return;
    }

    try {
      setUploading(true);
      setError("");

      await uploadVariantImages(
        productId,
        variant.id,
        selectedFiles
      );

      await loadImages();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to upload images."
      );
    } finally {
      setUploading(false);
      event.target.value = "";
    }
  };

  const handleSetPrimary = async (imageId) => {
    try {
      setActionLoading(true);
      setError("");

      await setPrimaryVariantImage(imageId);
      await loadImages();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to set primary image."
      );
    } finally {
      setActionLoading(false);
    }
  };

  const handleDelete = async (image) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this image?"
    );

    if (!confirmed) return;

    try {
      setActionLoading(true);
      setError("");

      await deleteVariantImage(image.id);
      await loadImages();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to delete image."
      );
    } finally {
      setActionLoading(false);
    }
  };

  const handleReorder = async (index, direction) => {
    const newIndex = index + direction;

    if (newIndex < 0 || newIndex >= images.length) return;

    const reorderedImages = [...images];

    [reorderedImages[index], reorderedImages[newIndex]] = [
      reorderedImages[newIndex],
      reorderedImages[index],
    ];

    try {
      setActionLoading(true);
      setError("");

      await reorderVariantImages(
        productId,
        variant.id,
        reorderedImages.map((image) => image.id)
      );

      await loadImages();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to reorder images."
      );
    } finally {
      setActionLoading(false);
    }
  };


return (
  <Box className="jc-gallery-embedded">
    <Box sx={{ mb: 2 }}>
      <Typography variant="h6">
        Variant Images
      </Typography>
      <Typography variant="body2">
        {variant?.color_name || "Variant"} — {images.length}/{MAX_IMAGES} images
      </Typography>
    </Box>

    {error && (
      <Alert severity="error" sx={{ mb: 2 }}>
        {error}
      </Alert>
    )}

    <Box className="jc-gallery-upload">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        multiple
        hidden
        onChange={handleUpload}
      />

      <Button
        variant="contained"
        startIcon={
          uploading
            ? <CircularProgress size={18} color="inherit" />
            : <CloudUpload />
        }
        disabled={uploading || images.length >= MAX_IMAGES || loading}
        onClick={() => fileInputRef.current?.click()}
        className="jc-gallery-upload-btn"
      >
        {uploading ? "Uploading..." : "Upload Images"}
      </Button>

      <Typography variant="caption">
        JPG, PNG or WEBP · Maximum 5MB per image · Up to 5 images
      </Typography>
    </Box>

    {loading ? (
      <Box className="jc-gallery-loading">
        <CircularProgress />
      </Box>
    ) : images.length === 0 ? (
      <Box className="jc-gallery-empty">
        <PhotoLibrary />
        <Typography>No images uploaded yet.</Typography>
      </Box>
    ) : (
      <Box className="jc-gallery-grid">
        {images.map((image, index) => (
          <Box className="jc-gallery-card" key={image.id}>
            <Box className="jc-gallery-image-wrap">
              <img
                src={getImageUrl(image.image_path)}
                alt={`${variant?.color_name || "Variant"} image ${index + 1}`}
                className="jc-gallery-image"
              />

              {Boolean(image.is_primary) && (
                <span className="jc-primary-label">
                  Primary
                </span>
              )}
            </Box>

            <Box className="jc-gallery-card-actions">
              <Tooltip title="Set as primary">
                <span>
                  <IconButton
                    size="small"
                    disabled={actionLoading || Boolean(image.is_primary)}
                    onClick={() => handleSetPrimary(image.id)}
                  >
                    {Boolean(image.is_primary)
                      ? <Star color="warning" />
                      : <StarBorder />}
                  </IconButton>
                </span>
              </Tooltip>

              <Tooltip title="Move up">
                <span>
                  <IconButton
                    size="small"
                    disabled={actionLoading || index === 0}
                    onClick={() => handleReorder(index, -1)}
                  >
                    <ArrowUpward fontSize="small" />
                  </IconButton>
                </span>
              </Tooltip>

              <Tooltip title="Move down">
                <span>
                  <IconButton
                    size="small"
                    disabled={actionLoading || index === images.length - 1}
                    onClick={() => handleReorder(index, 1)}
                  >
                    <ArrowDownward fontSize="small" />
                  </IconButton>
                </span>
              </Tooltip>

              <Tooltip title="Delete image">
                <span>
                  <IconButton
                    size="small"
                    color="error"
                    disabled={actionLoading}
                    onClick={() => handleDelete(image)}
                  >
                    <Delete fontSize="small" />
                  </IconButton>
                </span>
              </Tooltip>
            </Box>

            <Typography
              variant="caption"
              className="jc-gallery-order"
            >
              Display order: {image.display_order}
            </Typography>
          </Box>
        ))}
      </Box>
    )}
  </Box>
);

};

export default ProductVariantGallery;
