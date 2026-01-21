import api from "./api";

// Helper to get latest token
const getAuthConfig = () => ({
  headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
});

// ----- CRUD & API Operations -----

// Get all recipes with optional pagination, search, and sort
export const getRecipes = async ({ page = 1, limit = 10, search = "", sort = "" } = {}) => {
  const query = new URLSearchParams();
  if (page) query.append("page", page);
  if (limit) query.append("limit", limit);
  if (search) query.append("search", search);
  if (sort) query.append("sort", sort);

  const response = await api.get(`/recipes?${query.toString()}`, getAuthConfig());
  return response.data; // { total, page, limit, data: [...] }
};

// Get single recipe by ID
export const getRecipe = async (id) => {
  const response = await api.get(`/recipes/${id}`, getAuthConfig());
  return response.data; // { data: {...} }
};

// Create a new recipe
export const createRecipe = async (data) => {
  const response = await api.post("/recipes", data, getAuthConfig());
  return response.data; // { data: {...} }
};

// Update existing recipe
export const updateRecipe = async (id, data) => {
  const response = await api.patch(`/recipes/${id}`, data, getAuthConfig());
  return response.data; // { data: {...} }
};

// Delete a recipe
export const deleteRecipe = async (id) => {
  const response = await api.delete(`/recipes/${id}`, getAuthConfig());
  return response.data; // { message: 'Deleted' }
};
