import axios from 'axios';

const api = axios.create({
    baseURL: 'https://dummyjson.com',
    headers: {
        'Content-Type': 'application/json',
    },
});

export const getTodos = async (limit = 20, skip = 0) => {
    const response = await api.get(`/todos?limit=${limit}&skip=${skip}`);
    return response.data;
};

export const getTodo = async (id) => {
    const response = await api.get(`/todos/${id}`);
    return response.data;
};


export const getAllTodos = async () => {
    // limit=0 retrieves all todos in dummyjson
    const response = await api.get('/todos?limit=0');
    return response.data;
};

export default api;

