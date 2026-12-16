
import { useRef, useState } from "react";
import {
    Box,
    Button,
    Typography,
    Alert,
    IconButton
} from "@mui/material";

import DeleteIcon from "@mui/icons-material/Delete";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import ImageIcon from "@mui/icons-material/Image";
const MAX_IMAGES = 5;
const MAX_FILE_SIZE = 5 * 1024 * 1024;

const ALLOWED_TYPES = [
    "image/jpeg",
    "image/png",
    "image/webp"
];

const ProductMainImages = ({
    images = [],
    onChange,
    onBack,
    onNext,
    showNavigation = false
}) => {
    const fileInputRef = useRef(null);
    const [error, setError] = useState("");

    const handleFileSelect = (event) => {
        const selectedFiles = Array.from(event.target.files || []);
        setError("");

        const remainingSlots = MAX_IMAGES - images.length;

        if (remainingSlots <= 0) {
            setError("You can upload a maximum of 5 main product images.");
            event.target.value = "";
            return;
        }

        const validFiles = [];

        for (const file of selectedFiles) {
            if (!ALLOWED_TYPES.includes(file.type)) {
                setError(`${file.name}: Only JPG, PNG and WEBP images are allowed.`);
                continue;
            }

            if (file.size > MAX_FILE_SIZE) {
                setError(`${file.name}: Image size must not exceed 5 MB.`);
                continue;
            }

            validFiles.push(file);
        }

        const filesToAdd = validFiles.slice(0, remainingSlots);

        if (validFiles.length > remainingSlots) {
            setError(`Only ${remainingSlots} more image(s) can be added.`);
        }

        if (filesToAdd.length > 0) {
            const newImages = filesToAdd.map((file) => ({
                id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
                file,
                name: file.name,
                preview: URL.createObjectURL(file)
            }));

            onChange?.([...images, ...newImages]);
        }

        event.target.value = "";
    };

    const handleRemoveImage = (imageId) => {
        const imageToRemove = images.find(
            (image) => image.id === imageId
        );

        if (imageToRemove?.preview) {
            URL.revokeObjectURL(imageToRemove.preview);
        }

        onChange?.(
            images.filter((image) => image.id !== imageId)
        );

        setError("");
    };

    return (
        <Box className="jc-form-section">

            <Box className="jc-form-section-heading">
                <Box className="jc-form-step">02</Box>

                <Box>
                    <Typography variant="h6">
                        Main Product Images
                    </Typography>

                    <Typography color="text.secondary" variant="body2">
                        Upload the main images displayed for this product.
                    </Typography>
                </Box>
            </Box>

            <Box
                sx={{
                    backgroundColor: "#FFF9EF",
                    border: "1px dashed #D4AF57",
                    borderRadius: "12px",
                    padding: 3,
                    textAlign: "center",
                    mt: 3
                }}
            >
                <ImageIcon
                    sx={{ fontSize: 42, color: "#641B32" }}
                />

                <Typography fontWeight={600} mt={1}>
                    Upload Main Product Images
                </Typography>

                <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mt: 0.5, mb: 2 }}
                >
                    JPG, PNG or WEBP · Maximum 5 MB per image
                </Typography>

                <Button
                    variant="contained"
                    startIcon={<CloudUploadIcon />}
                    disabled={images.length >= MAX_IMAGES}
                    onClick={() => fileInputRef.current?.click()}
                    sx={{
                        backgroundColor: "#641B32",
                        "&:hover": {
                            backgroundColor: "#8E2945"
                        }
                    }}
                >
                    Choose Images
                </Button>

                <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    multiple
                    hidden
                    onChange={handleFileSelect}
                />

                <Typography variant="caption" display="block" mt={2}>
                    {images.length} / {MAX_IMAGES} images selected
                </Typography>
            </Box>

            {error && (
                <Alert severity="warning" sx={{ mt: 2 }}>
                    {error}
                </Alert>
            )}

            <Box
                sx={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))",
                    gap: 2,
                    mt: 3
                }}
            >
                {images.map((image, index) => (
                    <Box
                        key={image.id}
                        sx={{
                            position: "relative",
                            border: "1px solid #E5D8C9",
                            borderRadius: "10px",
                            overflow: "hidden",
                            backgroundColor: "#FFF9EF"
                        }}
                    >
                        <Box
                            component="img"
                            src={image.preview}
                            alt={image.name}
                            sx={{
                                width: "100%",
                                height: 150,
                                objectFit: "cover",
                                display: "block"
                            }}
                        />

                        <Box sx={{ p: 1 }}>
                            <Typography
                                variant="caption"
                                noWrap
                                display="block"
                            >
                                {image.name}
                            </Typography>

                            {index === 0 && (
                                <Typography
                                    variant="caption"
                                    sx={{
                                        color: "#641B32",
                                        fontWeight: 600
                                    }}
                                >
                                    First selected image
                                </Typography>
                            )}
                        </Box>

                        <IconButton
                            size="small"
                            onClick={() => handleRemoveImage(image.id)}
                            sx={{
                                position: "absolute",
                                top: 5,
                                right: 5,
                                backgroundColor: "#FFF9EF",
                                color: "#641B32",
                                "&:hover": {
                                    backgroundColor: "#F4D77C"
                                }
                            }}
                        >
                            <DeleteIcon fontSize="small" />
                        </IconButton>
                    </Box>
                ))}
            </Box>

{showNavigation && (
    <Box
        sx={{
            display: "flex",
            justifyContent: "space-between",
            mt: 4
        }}
    >
        <Button variant="outlined" onClick={onBack}>
            Back
        </Button>

        <Button variant="contained" onClick={onNext}>
            Next: Product Variants
        </Button>
    </Box>
)}

        </Box>
    );
};

export default ProductMainImages;
