
import api from "../../../services/api.js";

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
