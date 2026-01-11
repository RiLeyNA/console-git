import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000',
  withCredentials: true,
});

// Request interceptor - inject dev headers in dev mode
api.interceptors.request.use((config) => {
  const isDevMode = import.meta.env.VITE_DEV_MODE === 'true';

  if (isDevMode) {
    const devUserId = localStorage.getItem('dev-user-id');
    const devRole = localStorage.getItem('dev-role');

    if (devUserId) config.headers['x-dev-user-id'] = devUserId;
    if (devRole) config.headers['x-dev-role'] = devRole;
  } else {
    // Production: send session cookie
    const session = document.cookie.match(/console_session=([^;]+)/)?.[1];
    if (session) config.headers['authorization'] = `Bearer ${session}`;
  }

  return config;
});

// Response interceptor - handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export default api;
