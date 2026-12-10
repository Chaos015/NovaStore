
// Dirección de nuestro backend
const API_URL = 'http://localhost:3000';

// Comunicacion con la API
async function apiRequest(endpoint, options = {}) {

    const headers = {
        ...options.headers
    };

    // Agregar el token si existe
    const token = localStorage.getItem('token');

    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }

    // Indicar que enviamos JSON cuando corresponde
    if (options.body) {
        headers['Content-Type'] = 'application/json';
    }

    try {
        const response = await fetch(`${API_URL}${endpoint}`, {
            ...options,
            headers
        });

        const data = await response.json();

        // Error
        if (!response.ok) {
            throw new Error(
                data.mensaje || 'Ocurrió un error en la solicitud'
            );
        }

        return data;

    } catch (error) {
        console.error('Error de comunicación con la API:', error);
        throw error;
    }
}
