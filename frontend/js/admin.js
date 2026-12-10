// NOVASTORE - PANEL DE ADMINISTRACIÓN
// ==========================================

// Elementos HTML
const formularioProducto = document.getElementById('producto-form');
const mensajeProducto = document.getElementById('producto-mensaje');
const mensajePedido = document.getElementById('pedido-mensaje');

const tablaProductos = document.getElementById('productos-tabla');
const tablaPedidos = document.getElementById('pedidos-tabla');

// Variables
let productos = [];
let pedidos = [];

// VERIFICAR ACCESO DE ADMINISTRADOR

function verificarAccesoAdmin() {

    const token = localStorage.getItem('token');

    if (!token) {
        alert('Debes iniciar sesión para acceder.');
        window.location.href = 'login.html';
        return false;
    }

    try {
        // Leer el contenido del token JWT
        const contenido = token.split('.')[1];

        const datosUsuario = JSON.parse(
            atob(contenido.replace(/-/g, '+').replace(/_/g, '/'))
        );

        // Comprobar el rol
        if (datosUsuario.rol !== 'admin') {
            alert('No tienes permisos de administrador.');
            window.location.href = 'index.html';
            return false;
        }

        return true;

    } catch (error) {
        alert('Tu sesión no es válida. Inicia sesión nuevamente.');
        cerrarSesion();
        return false;
    }
}



// CARGAR PRODUCTOS

async function cargarProductos() {

    try {
        productos = await apiRequest('/productos');

        mostrarProductos();
        actualizarResumen();

    } catch (error) {
        tablaProductos.innerHTML = `
            <tr>
                <td colspan="5">Error al cargar los productos.</td>
            </tr>
        `;

        console.error(error);
    }
}


// Mostrar productos en la tabla
function mostrarProductos() {

    if (productos.length === 0) {
        tablaProductos.innerHTML = `
            <tr>
                <td colspan="5">No hay productos registrados.</td>
            </tr>
        `;
        return;
    }

    tablaProductos.innerHTML = productos.map(producto => `

        <tr>
            <td>${escaparHTML(producto.nombre)}</td>

            <td>$${Number(producto.precio).toFixed(2)}</td>

            <td>${escaparHTML(producto.categoria)}</td>

            <td>${producto.stock}</td>

            <td>
                <button
                    class="btn-primary"
                    data-accion="editar"
                    data-id="${producto._id}">
                    Editar
                </button>

                <button
                    class="category-btn"
                    data-accion="eliminar"
                    data-id="${producto._id}">
                    Eliminar
                </button>
            </td>
        </tr>

    `).join('');
}



//GUARDAR PRODUCTOS


formularioProducto.addEventListener('submit', async (event) => {

    event.preventDefault();

    const id = document.getElementById('producto-id').value;

    // Obtener información del formulario
    const producto = {
        nombre: document.getElementById('nombre').value.trim(),
        descripcion: document.getElementById('descripcion').value.trim(),
        precio: Number(document.getElementById('precio').value),
        categoria: document.getElementById('categoria').value.trim(),
        stock: Number(document.getElementById('stock').value),
        imagen: document.getElementById('imagen').value.trim()
    };

    try {

        if (id) {

            // Actualizar producto existente
            await apiRequest(`/productos/${id}`, {
                method: 'PUT',
                body: JSON.stringify(producto)
            });

            mensajeProducto.textContent =
                'Producto actualizado correctamente.';

        } else {

            // Crear producto nuevo
            await apiRequest('/productos', {
                method: 'POST',
                body: JSON.stringify(producto)
            });

            mensajeProducto.textContent =
                'Producto creado correctamente.';
        }

        formularioProducto.reset();

        document.getElementById('producto-id').value = '';

        await cargarProductos();

    } catch (error) {

        mensajeProducto.textContent = error.message;

    }

});


// EDITAR PRODUCTOS

function editarProducto(id) {

    const producto = productos.find(p => p._id === id);

    if (!producto) return;

    // Colocar los datos en el formulario
    document.getElementById('producto-id').value = producto._id;
    document.getElementById('nombre').value = producto.nombre;
    document.getElementById('descripcion').value = producto.descripcion;
    document.getElementById('precio').value = producto.precio;
    document.getElementById('categoria').value = producto.categoria;
    document.getElementById('stock').value = producto.stock;
    document.getElementById('imagen').value = producto.imagen;

    mensajeProducto.textContent = 'Editando producto...';

    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}



// ELIMINAR PRODUCTOS

async function eliminarProducto(id) {

    const confirmar = confirm(
        '¿Estás seguro de que deseas eliminar este producto?'
    );

    if (!confirmar) return;

    try {

        await apiRequest(`/productos/${id}`, {
            method: 'DELETE'
        });

        alert('Producto eliminado correctamente.');

        await cargarProductos();

    } catch (error) {

        alert(error.message);

    }
}


// Manejar botones de productos
tablaProductos.addEventListener('click', (event) => {

    const boton = event.target.closest('button[data-accion]');

    if (!boton) return;

    const id = boton.dataset.id;
    const accion = boton.dataset.accion;

    if (accion === 'editar') {
        editarProducto(id);
    }

    if (accion === 'eliminar') {
        eliminarProducto(id);
    }

});


// Cancelar edición
document.getElementById('cancelar-edicion')
    .addEventListener('click', () => {

        formularioProducto.reset();

        document.getElementById('producto-id').value = '';

        mensajeProducto.textContent = '';

    });



// CARGAR PEDIDOS


async function cargarPedidos() {

    try {

        pedidos = await apiRequest('/pedidos');

        mostrarPedidos();
        actualizarResumen();

    } catch (error) {

        tablaPedidos.innerHTML = `
            <tr>
                <td colspan="5">Error al cargar los pedidos.</td>
            </tr>
        `;

        console.error(error);

    }
}


// MOSTRAR PEDIDOS

function mostrarPedidos() {

    if (pedidos.length === 0) {

        tablaPedidos.innerHTML = `
            <tr>
                <td colspan="5">No hay pedidos registrados.</td>
            </tr>
        `;

        return;
    }

    tablaPedidos.innerHTML = pedidos.map(pedido => `

        <tr>

            <td>
                ${escaparHTML(pedido.usuario?.nombre || 'Cliente')}
            </td>

            <td>
                $${Number(pedido.total).toFixed(2)}
            </td>

            <td>
                ${pedido.fecha
                    ? new Date(pedido.fecha).toLocaleDateString('es-DO')
                    : 'Sin fecha'}
            </td>

            <td>

                <select class="estado-pedido">

                    <option value="pendiente"
                        ${pedido.estado === 'pendiente' ? 'selected' : ''}>
                        Pendiente
                    </option>

                    <option value="enviado"
                        ${pedido.estado === 'enviado' ? 'selected' : ''}>
                        Enviado
                    </option>

                    <option value="entregado"
                        ${pedido.estado === 'entregado' ? 'selected' : ''}>
                        Entregado
                    </option>

                </select>

            </td>

            <td>

                <button
                    class="btn-primary"
                    data-accion="actualizar-pedido"
                    data-id="${pedido._id}">
                    Actualizar
                </button>

            </td>

        </tr>

    `).join('');
}


// ACTUALIZAR ESTADO DE PEDIDOS

tablaPedidos.addEventListener('click', async (event) => {

    const boton = event.target.closest(
        'button[data-accion="actualizar-pedido"]'
    );

    if (!boton) return;

    const id = boton.dataset.id;

    const fila = boton.closest('tr');

    const estado = fila.querySelector('.estado-pedido').value;

    try {

        await apiRequest(`/pedidos/${id}/estado`, {
            method: 'PUT',
            body: JSON.stringify({ estado })
        });

        mensajePedido.textContent =
            'Estado del pedido actualizado correctamente.';

        await cargarPedidos();

    } catch (error) {

        mensajePedido.textContent = error.message;

    }

});



// ACTUALIZAR RESUMEN


function actualizarResumen() {

    // Total de productos
    document.getElementById('total-productos').textContent =
        productos.length;

    // Total de pedidos
    document.getElementById('total-pedidos').textContent =
        pedidos.length;

    // Pedidos pendientes
    const pendientes = pedidos.filter(
        pedido => pedido.estado === 'pendiente'
    );

    document.getElementById('pedidos-pendientes').textContent =
        pendientes.length;

    // Calcular ventas totales
    const ventas = pedidos.reduce(
        (total, pedido) => total + Number(pedido.total || 0),
        0
    );

    document.getElementById('total-ventas').textContent =
        '$' + ventas.toFixed(2);
}


// TEXTO MOSTRADO EN HTML PARA PROTECCION

function escaparHTML(texto) {

    return String(texto).replace(/[&<>"']/g, caracter => {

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



// INICIAR PANEL
async function iniciarPanel() {

    // Verificar permisos antes de cargar información
    if (!verificarAccesoAdmin()) return;

    // Cargar información
    await Promise.all([
        cargarProductos(),
        cargarPedidos()
    ]);

}

// Ejecutar
iniciarPanel();
