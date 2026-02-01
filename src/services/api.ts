import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('jobzy_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Handle response errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Skip redirect for login/register endpoints (let component handle the error)
      const isAuthEndpoint = error.config?.url?.includes('/auth/login') ||
        error.config?.url?.includes('/auth/register');

      if (!isAuthEndpoint) {
        // Token expired or invalid - redirect to login
        localStorage.removeItem('jobzy_token');
        localStorage.removeItem('jobzy_user');
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authApi = {
  register: async (data: { email: string; password: string; firstName?: string; lastName?: string }) => {
    const response = await api.post('/auth/register', data);
    return response.data;
  },

  login: async (data: { email: string; password: string }) => {
    const response = await api.post('/auth/login', data);
    return response.data;
  },

  getCurrentUser: async () => {
    const response = await api.get('/auth/me');
    return response.data;
  },
};

// Jobs API
export const jobsApi = {
  getAllJobs: async (params?: {
    location?: string;
    type?: string;
    page?: number;
    size?: number;
    sort?: string
  }) => {
    const response = await api.get('/jobs', { params });
    return response.data;
  },

  getJobById: async (id: string) => {
    const response = await api.get(`/jobs/${id}`);
    return response.data;
  },

  searchJobs: async (keyword: string, page = 0, size = 20) => {
    const response = await api.get('/jobs/search', {
      params: { keyword, page, size },
    });
    return response.data;
  },

  getMatchedJobs: async () => {
    const response = await api.get('/jobs/matches');
    return response.data;
  },
};

// Applications API
export const applicationsApi = {
  getUserApplications: async () => {
    const response = await api.get('/applications');
    return response.data;
  },

  submitApplication: async (data: {
    jobId: number;
    resumeId?: number;
    coverLetter?: string;
    notes?: string;
  }) => {
    const response = await api.post('/applications', data);
    return response.data;
  },

  getApplicationById: async (id: string) => {
    const response = await api.get(`/applications/${id}`);
    return response.data;
  },

  updateApplicationStatus: async (id: string, status: string) => {
    const response = await api.patch(`/applications/${id}/status`, null, {
      params: { status },
    });
    return response.data;
  },

  deleteApplication: async (id: string) => {
    const response = await api.delete(`/applications/${id}`);
    return response.data;
  },
};

// User API
export const userApi = {
  getProfile: async () => {
    const response = await api.get('/users/profile');
    return response.data;
  },

  updateProfile: async (data: { firstName?: string; lastName?: string }) => {
    const response = await api.put('/users/profile', data);
    return response.data;
  },

  getPreferences: async () => {
    const response = await api.get('/users/preferences');
    return response.data;
  },

  updatePreferences: async (data: {
    preferredLocations?: string[];
    preferredJobTypes?: string[];
    minSalary?: number;
    maxSalary?: number;
    remoteOnly?: boolean;
    experienceLevel?: string;
  }) => {
    const response = await api.put('/users/preferences', data);
    return response.data;
  },

  updateSkills: async (skills: string[]) => {
    const response = await api.put('/users/skills', skills);
    return response.data;
  },
};

export default api;
