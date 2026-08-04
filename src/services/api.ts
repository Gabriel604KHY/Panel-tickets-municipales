import axios from "axios";

const api = axios.create({
  baseURL:
    import.meta.env.VITE_API_URL ??
    "http://127.0.0.1:8000/api/v1/municipal",

  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },

  timeout: 10000,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("municipal_access_token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,

  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("municipal_access_token");
      localStorage.removeItem("municipal_usuario");
    }

    return Promise.reject(error);
  },
);

export default api;