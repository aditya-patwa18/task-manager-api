import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
});

export const getTasks = () => api.get('/tasks').then(res => res.data);
export const createTask = (taskData) => api.post('/tasks', taskData).then(res => res.data);
export const updateTask = (id, taskData) => api.patch(`/tasks/${id}`, taskData).then(res => res.data);
export const deleteTask = (id) => api.delete(`/tasks/${id}`).then(res => res.data);

export default api;
