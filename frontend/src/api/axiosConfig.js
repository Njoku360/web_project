import axios from 'axios';

const api = axios.create({
  baseURL: 'http://127.0.0.1:8000/api/',
  timeout: 10000,
  headers: {
  },
});

// Request interceptor to add token
api.interceptors.request.use(
   (config) => {
     const token = localStorage.getItem('access_token');
     if (token) {
       config.headers.Authorization = `Bearer ${token}`;
       }
       return config;
       },
       (error) => {
         return Promise.reject(error);
         }
);

//Response interceptor to handle token refresh
api.interceptors.response.use(
  (response) => response,
  async (error) => {
  const originalRequest = error.config;

  if (error.response?.status === 401 && !originalRequest._retry) {
    originalRequest._retry = true;

    try{
      const refreshToken = localStorage.getItem('refresh_token');
      const response = await axios.post('http://127.0.0.1:8000/api/auth/refresh/', {
        refresh: refreshToken
      });

      const newAccessToken = response.data.access;
      localStorage.setItem('access_token', newAccessToken);

      originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
      return api(originalRequest);
    } catch (refreshError) {
      // Refresh token failed, redirect login
      localStorage.clear();
      window.location.href = '/login';
      return Promise.reject(refreshError);
    }
  }

  return Promise.reject(error);
 }
);
export default api;
