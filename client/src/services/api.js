import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
});

// Add auth token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

const apiService = {
  // Auth
  loginUser: (data) => api.post('/auth/login', data),
  registerUser: (data) => api.post('/auth/register', data),
  getUserProfile: () => api.get('/auth/profile'),
  
  // Trips
  generateTrip: (data) => api.post('/trips/generate', data),
  saveTrip: (data) => api.post('/trips/save', data),
  getUserTrips: () => api.get('/trips'),
  getTripById: (id) => api.get(`/trips/${id}`),
  deleteTrip: (id) => api.delete(`/trips/${id}`),
  getSharedTrip: (shareId) => api.get(`/trips/shared/${shareId}`),
};

export default apiService;
