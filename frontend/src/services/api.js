import axios from "axios";

const API_BASE_URL = "http://localhost:5000/api";

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Add token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle response errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (email, password) => api.post("/auth/login", { email, password }),
  register: (username, email, password) =>
    api.post("/auth/register", { username, email, password }),
};

// Sweets API
export const sweetsAPI = {
  getSweets: () => api.get("/sweets"),
  getSweet: (id) => api.get(`/sweets/${id}`),
  searchSweets: (params) => api.get("/sweets/search", { params }),
  addSweet: (sweetData) => api.post("/sweets", sweetData),
  updateSweet: (id, sweetData) => api.put(`/sweets/${id}`, sweetData),
  deleteSweet: (id) => api.delete(`/sweets/${id}`),
  purchaseSweet: (id) => api.post(`/sweets/${id}/purchase`),
  restockSweet: (id, quantity) =>
    api.post(`/sweets/${id}/restock`, { quantity }),
};

export default api;
