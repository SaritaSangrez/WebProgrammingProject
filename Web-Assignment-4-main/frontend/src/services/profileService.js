import api from "./api";

const token = localStorage.getItem("token");
const config = { headers: { Authorization: `Bearer ${token}` } };

export const getProfile = async () => {
  const res = await api.get("/auth/me", config);
  return res.data;
};

export const updateProfile = async (data) => {
  const res = await api.patch("/auth/me", data, config);
  return res.data;
};
