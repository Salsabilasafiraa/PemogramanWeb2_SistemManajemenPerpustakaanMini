import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api",
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const getBooks = () => api.get("/buku");
export const getBookById = (id) => api.get(`/buku/${id}`);
export const createBook = (data) => api.post("/buku", data);
export const updateBook = (id, data) => api.put(`/buku/${id}`, data);
export const deleteBook = (id) => api.delete(`/buku/${id}`);

export const getLoans = () => api.get("/peminjaman");
export const getLoanById = (id) => api.get(`/peminjaman/${id}`);
export const createLoan = (data) => api.post("/peminjaman", data);
export const updateLoan = (id, data) => api.put(`/peminjaman/${id}`, data);
export const deleteLoan = (id) => api.delete(`/peminjaman/${id}`);

export const login = (data) => api.post("/login", data);
export const logout = () => api.post("/logout");
export const getProfile = () => api.get("/profile");

export const getDashboardStats = () => api.get("/dashboard/stats");
export const getStatistics = () => api.get("/statistik");

export default api;