import api from "./api";

export const getReports = async () => {
  try {
    const response = await api.get("/posts");

    return response.data;
  } catch (error) {
    console.error(error);
    return [];
  }
};