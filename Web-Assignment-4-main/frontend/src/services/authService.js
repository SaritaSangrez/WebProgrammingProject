// frontend/src/services/authService.js
import api from "./api";

export const registerUser = async (userData) => {
  const response = await api.post("/auth/register", userData);
  return response.data;
};

export const loginUser = async (credentials) => {
  const response = await api.post("/auth/login", credentials);
  // Save JWT token in localStorage
  if (response.data.token) {
    localStorage.setItem("token", response.data.token);
  }
  return response.data;
};

export const getCurrentUser = () => {
  const token = localStorage.getItem("token");
  if (!token) return null;
  // Decode token if needed (optional)
  return token;
};

export const logout = () => {
  localStorage.removeItem("token");
};
