// Registrar usuario
async function registrarUsuario(nombre, email, password) {
    return await apiRequest('/auth/registro', {
        method: 'POST',
        body: JSON.stringify({
            nombre,
            email,
            password
        })
    });
}

// Iniciar sesion
async function iniciarSesion(email, password) {
    const respuesta = await apiRequest('/auth/login', {
        method: 'POST',
        body: JSON.stringify({
            email,
            password
        })
    });

    // Guardar el token
    localStorage.setItem('token', respuesta.token);

    // Guardar información del usuario
    localStorage.setItem('usuario', JSON.stringify(respuesta.usuario));

    return respuesta;
}

// Cerrar sesion
function cerrarSesion() {
    localStorage.removeItem('token');
    localStorage.removeItem('usuario');

    window.location.href = '../index.html';
}

// Obtener usuario actual
function obtenerUsuario() {
    try {
        return JSON.parse(localStorage.getItem('usuario'));
    } catch (error) {
        return null;
    }
}

// Comprobar si hay una sesión activa
function estaAutenticado() {
    return Boolean(localStorage.getItem('token'));
}