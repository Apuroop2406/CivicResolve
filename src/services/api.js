import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:8081/api', // Spring Boot backend runs on 8081 (avoid port conflicts)
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add token to requests
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export const complaintService = {
    getAll: () => api.get('/complaints'),
    getById: (id) => api.get(`/complaints/${id}`),
    create: (data) => api.post('/complaints', data),
    updateStatus: (id, status) => api.put(`/complaints/${id}/status`, { status }),
    complete: (id, proofImageUrl, completionDescription) => api.put(`/complaints/${id}/complete`, { proofImageUrl, completionDescription }),
    uploadProofImage: (file) => {
        const formData = new FormData();
        formData.append('file', file);
        return api.post('/complaints/upload', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
    }
};

export const authService = {
    register: (data) => api.post('/auth/register', data),
    login: (data) => api.post('/auth/login', data)
};

export default api;
