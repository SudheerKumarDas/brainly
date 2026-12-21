
import api from "../../services/api.js";


// Register user
export const registerUser = async (userData) => {
  const response = await api.post("/users/register",userData);
  return response.data;
}

// Login user
export const loginUser = async (userData) => {
  const response = await api.post("/users/login",userData);
  return response.data;
}

// Get logged-in user
export const getCurrentUser = async () => {
  const response = await api.get("/users/me");
  return response.data;
}

// Logout User
export const logoutUser = async () => {
  const response = await api.post("/users/logout");
  return response.data;
}


// Create a new memory
export const createMemory = async (memoryData) => {
  const response = await api.post("/v1/memories", memoryData);
  return response.data;
};

// Get all memories
export const getMemories = async () => {
  const response = await api.get("/v1/memories");

  return response.data;
};

// Delete a memory
export const deleteMemory = async (memoryId) => {
  const response = await api.delete(`/v1/memories/${memoryId}`);

  return response.data;
};
