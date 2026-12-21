import api from "../../services/api.js";


// Register user
export const registerUser = async (userData) => {
  const response = await api.post("/v1/users/register",userData);
  return response.data;
}

// Login user
export const loginUser = async (userData) => {
  const response = await api.post("/v1/users/login",userData);
  return response.data;
}

// Get logged-in user
export const getCurrentUser = async () => {
  const response = await api.get("/v1/users/me");
  return response.data;
}

// Logout User
export const logoutUser = async () => {
  const response = await api.post("/v1/users/logout");
  return response.data;
}
