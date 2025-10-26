// API service layer for Flask backend integration
const BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Helper function for API calls
async function apiCall(endpoint, options = {}) {
  const token = localStorage.getItem('admin_token');
  
  const headers = {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options.headers,
  };

  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'API request failed');
    }

    return await response.json();
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
}

// Storage Units API
export const unitsAPI = {
  getAll: async () => {
    return apiCall('/units', {
      method: 'GET',
    });
  },

  getById: async (id) => {
    return apiCall(`/units/${id}`, {
      method: 'GET',
    });
  },

  update: async (id, data) => {
    return apiCall(`/units/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },

  create: async (data) => {
    return apiCall('/units', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  delete: async (id) => {
    return apiCall(`/units/${id}`, {
      method: 'DELETE',
    });
  },
};

// Bookings API
export const bookingsAPI = {
  create: async (data) => {
    return apiCall('/bookings', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  getAll: async () => {
    return apiCall('/bookings', {
      method: 'GET',
    });
  },
};

// Admin API
export const adminAPI = {
  login: async (data) => {
    return apiCall('/admin/login', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },
};

// Features API
export const featuresAPI = {
  getAll: async () => {
    return apiCall('/features', {
      method: 'GET',
    });
  },

  create: async (data) => {
    return apiCall('/features', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },
};