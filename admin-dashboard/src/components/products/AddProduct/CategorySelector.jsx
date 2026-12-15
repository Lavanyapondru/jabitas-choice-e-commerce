
import { FormControl, InputLabel, MenuItem, Select } from "@mui/material";

const CategorySelector = ({
    categories = [],
    value = {},
    onChange,
    disabled = false
}) => {
    const mainCategories = categories.filter(
        (item) =>
            Number(item.level) === 1 &&
            (item.parent_id === null || item.parent_id === undefined) &&
            item.status === "active"
    );

    const subCategories = categories.filter(
        (item) =>
            Number(item.level) === 2 &&
            Number(item.parent_id) === Number(value.mainCategory) &&
            item.status === "active"
    );

    const childCategories = categories.filter(
        (item) =>
            Number(item.level) === 3 &&
            Number(item.parent_id) === Number(value.subCategory) &&
            item.status === "active"
    );

    const handleMainChange = (id) => {
        onChange({
            mainCategory: id,
            subCategory: "",
            childCategory: ""
        });
    };

    const handleSubChange = (id) => {
        onChange({
            ...value,
            subCategory: id,
            childCategory: ""
        });
    };

    const handleChildChange = (id) => {
        onChange({
            ...value,
            childCategory: id
        });
    };

    const selectStyles = {
        "& .MuiOutlinedInput-root": {
            borderRadius: "8px",
            backgroundColor: "#FFF9EF",
            "&.Mui-focused fieldset": {
                borderColor: "#641B32"
            }
        },
        "& .MuiInputLabel-root.Mui-focused": {
            color: "#641B32"
        }
    };

    return (
        <div className="jc-category-selector">

            <div className="jc-form-section-heading">
                <span className="jc-form-step">01</span>
                <div>
                    <h3>Product Category</h3>
                    <p>
                        Select a main category. The next two levels are optional.
                    </p>
                </div>
            </div>

            <div className="jc-form-grid jc-form-grid-three">

                <FormControl fullWidth required sx={selectStyles}>
                    <InputLabel>Main Category *</InputLabel>

                    <Select
                        value={value.mainCategory || ""}
                        label="Main Category *"
                        disabled={disabled}
                        onChange={(e) => handleMainChange(e.target.value)}
                    >
                        {mainCategories.map((category) => (
                            <MenuItem
                                key={category.id}
                                value={String(category.id)}
                            >
                                {category.category_name}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>

                <FormControl
                    fullWidth
                    disabled={!value.mainCategory || disabled || subCategories.length === 0}
                    sx={selectStyles}
                >
                    <InputLabel>Subcategory (Optional)</InputLabel>

                    <Select
                        value={value.subCategory || ""}
                        label="Subcategory (Optional)"
                        onChange={(e) => handleSubChange(e.target.value)}
                    >
                        <MenuItem value="">
                            <em>None</em>
                        </MenuItem>

                        {subCategories.map((category) => (
                            <MenuItem
                                key={category.id}
                                value={String(category.id)}
                            >
                                {category.category_name}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>

                <FormControl
                    fullWidth
                    disabled={!value.subCategory || disabled || childCategories.length === 0}
                    sx={selectStyles}
                >
                    <InputLabel>Third Category (Optional)</InputLabel>

                    <Select
                        value={value.childCategory || ""}
                        label="Third Category (Optional)"
                        onChange={(e) => handleChildChange(e.target.value)}
                    >
                        <MenuItem value="">
                            <em>None</em>
                        </MenuItem>

                        {childCategories.map((category) => (
                            <MenuItem
                                key={category.id}
                                value={String(category.id)}
                            >
                                {category.category_name}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>

            </div>

            <div className="jc-category-hint">
                <strong>Selected hierarchy:</strong>{" "}
                {[
                    categories.find(
                        (item) => String(item.id) === String(value.mainCategory)
                    )?.category_name,
                    categories.find(
                        (item) => String(item.id) === String(value.subCategory)
                    )?.category_name,
                    categories.find(
                        (item) => String(item.id) === String(value.childCategory)
                    )?.category_name
                ]
                    .filter(Boolean)
                    .join("  →  ") || "Please select a main category"}
            </div>

        </div>
    );
};

export default CategorySelector;
