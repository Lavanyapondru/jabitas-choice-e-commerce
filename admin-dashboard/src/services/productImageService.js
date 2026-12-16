
import api from "./api";

export const getVariantImages = async (productId, variantId) => {
  const response = await api.get(
    `/products/${productId}/variants/${variantId}/images`
  );
  return response.data;
};

export const uploadVariantImages = async (
    productId,
    variantId,
    files
) => {
    const formData = new FormData();

    files.forEach((file) => {
        formData.append("images", file, file.name);
    });

    const response = await api.post(
        `/products/${productId}/variants/${variantId}/images`,
        formData
    );

    return response.data;
};
export const deleteVariantImage = async (imageId) => {
  const response = await api.delete(`/products/images/${imageId}`);
  return response.data;
};

export const setPrimaryVariantImage = async (imageId) => {
  const response = await api.patch(`/products/images/${imageId}/primary`);
  return response.data;
};

// Upload main product images
export const uploadProductImages = async (productId, files) => {
  const formData = new FormData();

  files.forEach((file) => {
    formData.append("images", file, file.name);
  });

  const response = await api.post(
    `/products/${productId}/images`,
    formData
  );

  return response.data;
};


// Get main product images
export const getProductImages = async (productId) => {
    const response = await api.get(
        `/products/${productId}/images`
    );

    return response.data;
};
export const reorderVariantImages = async (
  productId,
  variantId,
  imageIds
) => {
  const response = await api.patch(
    `/products/${productId}/variants/${variantId}/images/reorder`,
    { image_ids: imageIds }
  );

  return response.data;
};
