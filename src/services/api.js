import axios from "axios";
import { toast } from "react-toastify";

const api = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.response.use(
  (response) => response,

  (error) => {
    if (error.response) {
      toast.error(
        error.response.data?.message ||
          "Server Error"
      );
    } else if (error.request) {
      toast.error(
        "No response received from server"
      );
    } else {
      toast.error(error.message);
    }

    return Promise.reject(error);
  }
);

export default api;