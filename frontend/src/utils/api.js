import axios from 'axios';

const API = axios.create({
    baseURL: '/api',
    headers: { 'Content-Type': 'application/json' },
});

// Attach token to every request if present
API.interceptors.request.use((config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Redirect on 401
API.interceptors.response.use(
    (res) => res,
    (err) => {
        if (err.response?.status === 401) {
            localStorage.removeItem('authToken');
            localStorage.removeItem('authUser');
            window.location.href = '/login';
        }
        return Promise.reject(err);
    }
);

export const authAPI = {
    register: (data) => API.post('/auth/register', data),
    login: (data) => API.post('/auth/login', data),
    me: () => API.get('/auth/me'),
};

export const protectedAPI = {
    dashboard: () => API.get('/protected/dashboard'),
    adminUsers: () => API.get('/protected/admin'),
    deleteUser: (id) => API.delete(`/protected/admin/users/${id}`),
    changeRole: (id, role) => API.patch(`/protected/admin/users/${id}/role`, { role }),
};

export default API;
