import axios from 'axios';

const api = axios.create({
  baseURL: 'https://civix-ai-fes5.vercel.app/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const submitComplaint = async (complaintData) => {
  const response = await api.post('/complaints/', complaintData);
  return response.data;
};

export const analyzeComplaint = async (description, imageUrl) => {
  const response = await api.post('/complaints/analyze', {
    description,
    image_url: imageUrl,
  });
  return response.data;
};

export const getComplaints = async () => {
  const response = await api.get('/complaints/');
  return response.data;
};

export const getComplaint = async (id) => {
  const response = await api.get(`/complaints/${id}`);
  return response.data;
};

export const updateComplaintStatus = async (id, status, assignedTo) => {
  const response = await api.patch(`/complaints/${id}/status`, {
    status,
    assigned_to: assignedTo,
  });
  return response.data;
};

export default api;