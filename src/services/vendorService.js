import api from "./api";

export const getVendors = async () => {
  try {
    const response = await api.get("/users");
    return response.data;
  } catch (error) {
    console.error("Failed to fetch vendors:", error);
    throw error;
  }
};