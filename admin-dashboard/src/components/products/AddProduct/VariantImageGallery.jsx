
import { useRef, useState } from "react";
import {
    Box,
    Button,
    Typography,
    IconButton,
    Alert
} from "@mui/material";

import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import DeleteIcon from "@mui/icons-material/Delete";
import ImageIcon from "@mui/icons-material/Image";

const MAX_IMAGES = 5;
const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];

const VariantImageGallery = ({ images = [], onChange }) => {
    const inputRef = useRef(null);
    const [error, setError] = useState("");

    const handleSelect = (event) => {
        const files = Array.from(event.target.files || []);
        const remaining = MAX_IMAGES - images.length;
        const validImages = [];

        setError("");

        files.forEach((file) => {
            if (!ALLOWED_TYPES.includes(file.type)) {
                setError("Only JPG, PNG and WEBP images are allowed.");
                return;
            }

            if (file.size > MAX_FILE_SIZE) {
                setError(`${file.name} exceeds the 5 MB limit.`);
                return;
            }

            validImages.push(file);
        });

        const selected = validImages.slice(0, remaining);

        if (validImages.length > remaining) {
            setError(`You can add only ${remaining} more image(s).`);
        }

        if (selected.length) {
            const newImages = selected.map((file) => ({
                id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
                file,
                name: file.name,
                preview: URL.createObjectURL(file)
            }));

            onChange?.([...images, ...newImages]);
        }

        event.target.value = "";
    };

    const handleRemove = (id) => {
        const image = images.find((item) => item.id === id);

        if (image?.preview) {
            URL.revokeObjectURL(image.preview);
        }

        onChange?.(images.filter((item) => item.id !== id));
        setError("");
    };

    return (
        <Box sx={{ mt: 3 }}>
            <Box className="jc-form-section-heading">
                <Box className="jc-form-step">02</Box>
                <Box>
                    <Typography variant="h6">
                        Variant Images
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        Upload images for this colour variant. Maximum 5 images.
                    </Typography>
                </Box>
            </Box>

            <Box
                sx={{
                    p: 3,
                    textAlign: "center",
                    background: "#FFF9EF",
                    border: "1px dashed #D4AF57",
                    borderRadius: "12px"
                }}
            >
                <ImageIcon sx={{ fontSize: 38, color: "#641B32" }} />

                <Typography fontWeight={600} sx={{ mt: 1 }}>
                    Upload Variant Images
                </Typography>

                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    JPG, PNG or WEBP · Maximum 5 MB per image
                </Typography>

                <Button
                    variant="contained"
                    startIcon={<CloudUploadIcon />}
                    disabled={images.length >= MAX_IMAGES}
                    onClick={() => inputRef.current?.click()}
                >
                    Choose Images
                </Button>

                <input
                    ref={inputRef}
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    multiple
                    hidden
                    onChange={handleSelect}
                />

                <Typography variant="caption" display="block" sx={{ mt: 1 }}>
                    {images.length} / 5 images selected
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
                    gridTemplateColumns: "repeat(auto-fill, minmax(130px, 1fr))",
                    gap: 2,
                    mt: 2
                }}
            >
                {images.map((image) => (
                    <Box
                        key={image.id}
                        sx={{
                            position: "relative",
                            border: "1px solid #E9DFD2",
                            borderRadius: 2,
                            overflow: "hidden"
                        }}
                    >
                        <Box
                            component="img"
                            src={image.preview}
                            alt={image.name}
                            sx={{
                                width: "100%",
                                height: 135,
                                objectFit: "cover",
                                display: "block"
                            }}
                        />

                        <Typography
                            variant="caption"
                            noWrap
                            display="block"
                            sx={{ p: 1 }}
                        >
                            {image.name}
                        </Typography>

                        <IconButton
                            size="small"
                            onClick={() => handleRemove(image.id)}
                            sx={{
                                position: "absolute",
                                top: 5,
                                right: 5,
                                background: "#FFF9EF",
                                color: "#641B32"
                            }}
                        >
                            <DeleteIcon fontSize="small" />
                        </IconButton>
                    </Box>
                ))}
            </Box>
        </Box>
    );
};

export default VariantImageGallery;
