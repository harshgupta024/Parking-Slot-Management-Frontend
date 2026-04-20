import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: `${API_BASE}/api`
});

export const getSlots = async () => {
  const response = await api.get('/slots');
  return response.data;
};

export const assignSlot = async (payload) => {
  const response = await api.post('/assign-slot', payload);
  return response.data;
};

export const releaseSlot = async (slotId) => {
  const response = await api.post(`/release-slot/${slotId}`);
  return response.data;
};
