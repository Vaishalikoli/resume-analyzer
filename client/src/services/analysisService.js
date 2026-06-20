import axios from 'axios';

const API_URL = 'http://localhost:5001/api/analyses';

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  }
});

// Add token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

const analysisService = {
  // Save analysis
  saveAnalysis: async (analysisData) => {
    const response = await api.post('/', analysisData);
    return response.data;
  },

  // Get all analyses
  getAnalyses: async () => {
    const response = await api.get('/');
    return response.data;
  },

  // Get single analysis
  getAnalysis: async (id) => {
    const response = await api.get(`/${id}`);
    return response.data;
  },

  // Delete analysis
  deleteAnalysis: async (id) => {
    const response = await api.delete(`/${id}`);
    return response.data;
  },

  // Clear all analyses
  clearAllAnalyses: async () => {
    const response = await api.delete('/');
    return response.data;
  },
};

export default analysisService;
