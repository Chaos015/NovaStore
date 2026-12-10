// Función global para escapar HTML de forma segura
function escaparHTML(texto) {
    return String(texto ?? '').replace(/[&<>"']/g, caracter => {
        const caracteres = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        };
        return caracteres[caracter];
    });
}

// Actualizar el menu si el usuario ha iniciado sesión
function actualizarMenuUsuario() {
    const usuario = obtenerUsuario();
    const userMenu = document.getElementById('user-menu');

    if (!userMenu) return;

    if (usuario) {
    userMenu.innerHTML = `
        <span>Hola, ${escaparHTML(usuario.nombre)}</span>
        <a href="#" id="cerrar-sesion">Cerrar sesión</a>
    `;
} 

else {
        userMenu.innerHTML = `
            <a href="login.html" class="btn-login">
                Iniciar sesión
            </a>
        `;
    }

    const botonCerrarSesion = document.getElementById('cerrar-sesion');

    if (botonCerrarSesion) {
        botonCerrarSesion.addEventListener('click', (event) => {
            event.preventDefault();
            cerrarSesion();
        });
    }
}

//Navegador exclusivo para administradores
document.addEventListener('DOMContentLoaded', () => {
    const usuario = obtenerUsuario();
    const navbar = document.getElementById('navbar');

    if (usuario && usuario.rol === 'admin' && navbar) {
        const adminLink = document.createElement('a');
        adminLink.href = 'admin.html';
        adminLink.textContent = 'Panel Admin';
        adminLink.classList.add('btn-admin');
        navbar.appendChild(adminLink);
    }
});



// Ejecutar al cargar la página
actualizarMenuUsuario();
