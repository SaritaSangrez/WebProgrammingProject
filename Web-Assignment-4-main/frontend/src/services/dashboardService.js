import api from "./api";

const token = localStorage.getItem("token");
const config = { headers: { Authorization: `Bearer ${token}` } };

export const getDashboardData = async () => {
  const response = await api.get("/dashboard", config);
  return response.data;
};
