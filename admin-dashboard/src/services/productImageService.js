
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

  console.log("FormData entries:", [...formData.entries()]);

  const response = await api.post(
    `/products/${productId}/variants/${variantId}/images`,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
      transformRequest: [(data) => data],
    }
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
