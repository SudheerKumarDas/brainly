import api from "../../services/api.js";


// Create a new memory
export const createMemory = async (memoryData) => {
  const response = await api.post("/v1/memories", memoryData);
  return response.data;
};

// Get all memories
export const getAllMemories = async () => {
  const response = await api.get("/v1/memories");

  return response.data;
};

// Delete a memory
export const deleteMemory = async (memoryId) => {
  const response = await api.delete(`/v1/memories/${memoryId}`);

  return response.data;
};

// Get a single memory
export const getMemory = async (id) => {
  const response = await api.get(`/v1/memories/${id}`);
  return response.data;
};

// Update a memory
export const updateMemory = async (id, memoryData) => {
  const response = await api.patch(`/v1/memories/${id}`, memoryData);
  return response.data;
};

// Toggle favorite
export const toggleFavorite = async (id) => {
  const response = await api.patch(`/v1/memories/${id}/favorite`);
  return response.data;
};

// Toggle archive
export const toggleArchived = async (id) => {
  const response = await api.patch(`/v1/memories/${id}/archived`);
  return response.data;
};

