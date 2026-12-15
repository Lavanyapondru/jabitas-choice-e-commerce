
import api from "./api";

export const getProductVariants = async (productId) => {
  const response = await api.get(`/products/${productId}/variants`);
  return response.data;
};

export const createProductVariant = async (productId, variantData) => {
  const response = await api.post(
    `/products/${productId}/variants`,
    variantData
  );
  return response.data;
};

export const updateProductVariant = async (variantId, variantData) => {
  const response = await api.put(
    `/products/variants/${variantId}`,
    variantData
  );
  return response.data;
};

export const deleteProductVariant = async (variantId) => {
  const response = await api.delete(`/products/variants/${variantId}`);
  return response.data;
};
