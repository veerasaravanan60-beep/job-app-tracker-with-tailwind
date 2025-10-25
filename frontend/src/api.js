import axios from 'axios';
const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000/api';
const api = axios.create({ baseURL: API_BASE });
export const getApps = () => api.get('/applications');
export const createApp = (data) => api.post('/applications', data);
export const updateApp = (id, data) => api.put(`/applications/${id}`, data);
export const deleteApp = (id) => api.delete(`/applications/${id}`);
export default api;
