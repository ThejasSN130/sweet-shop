import axios from "axios";

// Base URL for backend API
const API_BASE_URL = "http://localhost:5000/api";

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Add Authorization token to every request if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle response errors globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Logout user on unauthorized
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

// Auth API endpoints
export const authAPI = {
  login: (email, password) => api.post("/auth/login", { email, password }),
  register: (username, email, password) =>
    api.post("/auth/register", { username, email, password }),
};

// Sweets API endpoints
export const sweetsAPI = {
  // Fetch all sweets
  getSweets: () => api.get("/sweets"),

  // Fetch single sweet by ID
  getSweet: (id) => api.get(`/sweets/${id}`),

  // Search sweets by query parameters
  searchSweets: (params) => api.get("/sweets/search", { params }),

  // Admin: Add a new sweet
  addSweet: (sweetData) => api.post("/sweets", sweetData),

  // Admin: Update sweet by ID
  updateSweet: (id, sweetData) => api.put(`/sweets/${id}`, sweetData),

  // Admin: Delete sweet by ID
  deleteSweet: (id) => api.delete(`/sweets/${id}`),

  // Purchase sweet by ID (authenticated users)
  purchaseSweet: (id) => api.post(`/sweets/${id}/purchase`),

  // Admin: Restock sweet by ID
  restockSweet: (id, quantity) =>
    api.post(`/sweets/${id}/restock`, { quantity }),
};

export default api;
