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
    } else {
        userMenu.innerHTML = `
            <a href="pages/login.html" class="btn-login">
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

// Ejecutar al cargar la página
actualizarMenuUsuario();
