// API сервис для взаимодействия с backend
const API_BASE_URL = process.env.NODE_ENV === 'production' 
  ? 'https://your-domain.com/api'  // Замените на ваш домен
  : 'http://localhost:5000/api';

// Универсальная функция для выполнения API запросов
const apiRequest = async (endpoint, options = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  };

  // Добавляем токен аутентификации, если он есть
  const token = localStorage.getItem('authToken');
  if (token && !endpoint.startsWith('/auth')) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(url, config);

  // Если ответ не OK, выбрасываем ошибку
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({ message: 'Network error' }));
    throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
  }

  // Для DELETE запросов не возвращаем тело
  if (response.status === 204 || endpoint.includes('/logout')) {
    return {};
  }

  return await response.json();
};

// Аутентификация
export const authService = {
  register: (userData) => apiRequest('/auth/register', {
    method: 'POST',
    body: JSON.stringify(userData),
  }),

  login: (credentials) => apiRequest('/auth/login', {
    method: 'POST',
    body: JSON.stringify(credentials),
  }),

  getCurrentUser: () => apiRequest('/auth/me', {
    method: 'GET',
  }),
};

// Работа с предметами коллекции
export const itemsService = {
  getAll: (filters = {}) => {
    const queryParams = new URLSearchParams(filters);
    return apiRequest(`/items?${queryParams.toString()}`, {
      method: 'GET',
    });
  },

  getById: (id) => apiRequest(`/items/${id}`, {
    method: 'GET',
  }),

  create: (itemData) => {
    // Для отправки изображений используем FormData
    const formData = new FormData();
    
    // Добавляем текстовые поля
    Object.keys(itemData).forEach(key => {
      if (key === 'frontImage' || key === 'backImage') {
        if (itemData[key]) {
          formData.append(key, itemData[key]);
        }
      } else {
        formData.append(key, itemData[key]);
      }
    });

    return apiRequest('/items', {
      method: 'POST',
      body: formData,
      // Не устанавливаем Content-Type, т.к. он будет установлен автоматически с boundary
      headers: {},
    });
  },

  update: (id, itemData) => {
    const formData = new FormData();
    
    // Добавляем текстовые поля
    Object.keys(itemData).forEach(key => {
      if (key === 'frontImage' || key === 'backImage') {
        if (itemData[key]) {
          formData.append(key, itemData[key]);
        }
      } else {
        formData.append(key, itemData[key]);
      }
    });

    return apiRequest(`/items/${id}`, {
      method: 'PUT',
      body: formData,
      headers: {},
    });
  },

  delete: (id) => apiRequest(`/items/${id}`, {
    method: 'DELETE',
  }),

  getStats: () => apiRequest('/items/stats', {
    method: 'GET',
  }),
};

// Работа с историей
export const historyService = {
  getUserHistory: (params = {}) => {
    const queryParams = new URLSearchParams(params);
    return apiRequest(`/history?${queryParams.toString()}`, {
      method: 'GET',
    });
  },

  getItemHistory: (itemId) => apiRequest(`/history/item/${itemId}`, {
    method: 'GET',
  }),
};

export default {
  authService,
  itemsService,
  historyService,
};