import api from "./api";

export const getRisks = async () => {
  try {
    const response = await api.get("/products");

    return response.data;
  } catch (error) {
    console.error(error);
    return [];
  }
};