import axios from 'axios';

// Creamos una instancia configurada de Axios
const api = axios.create({
    baseURL: 'http://localhost:8000/api/', // La dirección de tu Docker
    headers: {
        'Content-Type': 'application/json',
    },
});

// Función específica para el login
export const loginUser = async (username, password) => {
    const response = await api.post('auth/login/', {
        username,
        password
    });
    return response.data; // Esto devolverá los tokens JWT
};

export default api;