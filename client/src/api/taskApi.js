import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Get all tasks with optional filters
export const fetchTasks = async (params = {}) => {
  const response = await api.get('/tasks', { params });
  return response.data;
};

// Get a single task
export const fetchTask = async (id) => {
  const response = await api.get(`/tasks/${id}`);
  return response.data;
};

// Create a new task
export const createTask = async (taskData) => {
  const response = await api.post('/tasks', taskData);
  return response.data;
};

// Update a task
export const updateTask = async (id, taskData) => {
  const response = await api.put(`/tasks/${id}`, taskData);
  return response.data;
};

// Delete a task
export const deleteTask = async (id) => {
  const response = await api.delete(`/tasks/${id}`);
  return response.data;
};

// Get task statistics
export const fetchTaskStats = async () => {
  const response = await api.get('/tasks/stats');
  return response.data;
};

export default api;
