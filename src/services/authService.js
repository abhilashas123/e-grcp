import api from "./api";

export const login = async (credentials) => {
  const response = await api.post("/posts", credentials);
  return response.data;
};