import api from "./api";

export const getCompliance = async () => {
  try {
    const response = await api.get("/comments");

    return response.data;
  } catch (error) {
    console.error(error);
    return [];
  }
};