import API_BASE_URL from './config';

const apiFetch = (endpoint, options = {}) => {
    return fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        credentials: 'include', // assuming all need credentials
    });
};

export default apiFetch;