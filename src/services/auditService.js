import api from "./api";

export const getAudits = async () => {
  try {
    const response = await api.get("/todos");

    return response.data;
  } catch (error) {
    console.error(error);
    return [];
  }
};