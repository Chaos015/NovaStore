// Evitar que los textos introduzcan código HTML no deseado
function escaparHTML(texto) {
    return String(texto ?? '').replace(/[&<>"']/g, caracter => {
        const caracteres = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#039;'
        };

        return caracteres[caracter];
    });
}

// Funcion para obtener el carrito guardado en el navegador
function obtenerCarrito() {
    try {
        return JSON.parse(localStorage.getItem('carrito')) || [];
    } catch (error) {
        return [];
    }
}

// Guardar el carrito
function guardarCarrito(carrito) {
    localStorage.setItem('carrito', JSON.stringify(carrito));
}

// Agregar un producto al carrito
function agregarAlCarrito(producto) {

    const carrito = obtenerCarrito();

    // Buscar si el producto ya está agregado
    const productoExistente = carrito.find(
        item => item.productoId === producto._id
    );

    if (producto.stock < 1) {
        alert('Este producto no tiene unidades disponibles.');
        return;
    }

    if (productoExistente) {

        // Evitar superar el inventario disponible
        if (productoExistente.cantidad >= producto.stock) {
            alert('No hay más unidades disponibles de este producto.');
            return;
        }

        productoExistente.cantidad++;

    } else {

        // Agregar un producto nuevo
        carrito.push({
            productoId: producto._id,
            nombre: producto.nombre,
            precio: producto.precio,
            imagen: producto.imagen,
            cantidad: 1,
            stock: producto.stock
        });

    }

    guardarCarrito(carrito);

    alert(`${producto.nombre} agregado al carrito.`);
}

// Cambiar la cantidad de un producto
function cambiarCantidad(productoId, cantidad) {

    const carrito = obtenerCarrito();

    const producto = carrito.find(
        item => item.productoId === productoId
    );

    if (!producto) return;

    if (!Number.isInteger(cantidad) || cantidad < 1) {
        return;
    }

    if (cantidad > producto.stock) {
        alert('No hay suficiente inventario disponible.');
        return;
    }

    producto.cantidad = cantidad;

    guardarCarrito(carrito);
}

// Eliminar un producto del carrito
function eliminarDelCarrito(productoId) {

    const carrito = obtenerCarrito();

    const nuevoCarrito = carrito.filter(
        item => item.productoId !== productoId
    );

    guardarCarrito(nuevoCarrito);
}

// Vaciar el carrito completo
function vaciarCarrito() {

    localStorage.removeItem('carrito');

}

// Calcular el total de la compra
function calcularTotal() {

    const carrito = obtenerCarrito();

    return carrito.reduce((total, producto) => {
        return total + producto.precio * producto.cantidad;
    }, 0);

}

// Contar unidades en el carrito
function contarProductosCarrito() {

    const carrito = obtenerCarrito();

    return carrito.reduce((total, producto) => {
        return total + producto.cantidad;
    }, 0);

}


// Mostrar los productos dentro de la página del carrito
function mostrarCarrito() {

    const contenedor = document.getElementById('carrito-container');

    // Si no estamos en la página del carrito, salir
    if (!contenedor) return;

    const carrito = obtenerCarrito();

    // Comprobar si está vacío
    if (carrito.length === 0) {
        contenedor.innerHTML = `
            <p>Tu carrito está vacío.</p>
        `;

        actualizarTotalCarrito();
        return;
    }

    // Crear las tarjetas de productos
    contenedor.innerHTML = carrito.map(producto => `
        <div class="cart-item">

            <img
                src="${escaparHTML(producto.imagen)}"
                alt="${escaparHTML(producto.nombre)}"
            >

            <div class="cart-item-info">

                <h3>${escaparHTML(producto.nombre)}</h3>

                <p>
                    Precio: $${Number(producto.precio).toFixed(2)}
                </p>

                <p>
                    Cantidad: ${producto.cantidad}
                </p>

                <div class="cart-actions">

                    <button
                        class="category-btn"
                        data-action="restar"
                        data-id="${escaparHTML(producto.productoId)}"
                    >−</button>

                    <button
                        class="category-btn"
                        data-action="sumar"
                        data-id="${escaparHTML(producto.productoId)}"
                    >+</button>

                    <button
                        class="category-btn"
                        data-action="eliminar"
                        data-id="${escaparHTML(producto.productoId)}"
                    >Eliminar</button>

                </div>

            </div>

            <strong>
                $${(producto.precio * producto.cantidad).toFixed(2)}
            </strong>

        </div>
    `).join('');

    actualizarTotalCarrito();
}

// Actualizar el total
function actualizarTotalCarrito() {

    const elemento = document.getElementById('carrito-total');

    if (elemento) {
        elemento.textContent = `$${calcularTotal().toFixed(2)}`;
    }
}

// Escuchar los botones del carrito
document.addEventListener('click', (event) => {

    const boton = event.target.closest('[data-action]');

    if (!boton) return;

    const productoId = boton.dataset.id;
    const accion = boton.dataset.action;

    const carrito = obtenerCarrito();

    const producto = carrito.find(
        item => item.productoId === productoId
    );

    if (!producto) return;

    if (accion === 'sumar') {
        cambiarCantidad(productoId, producto.cantidad + 1);
    }

    if (accion === 'restar') {
        if (producto.cantidad === 1) {
            eliminarDelCarrito(productoId);
        } else {
            cambiarCantidad(productoId, producto.cantidad - 1);
        }
    }

    if (accion === 'eliminar') {
        eliminarDelCarrito(productoId);
    }

    mostrarCarrito();
});

// Vaciar el carrito
const botonVaciar = document.getElementById('vaciar-carrito');

if (botonVaciar) {
    botonVaciar.addEventListener('click', () => {
        vaciarCarrito();
        mostrarCarrito();
    });
}

// Mostrar al abrir lapágina
mostrarCarrito();


 // Finalizar compra
const botonFinalizar = document.getElementById('finalizar-compra');

if (botonFinalizar) {

    botonFinalizar.addEventListener('click', async () => {

        const carrito = obtenerCarrito();

        // Comprobar si el carrito está vacío
        if (carrito.length === 0) {
            alert('Tu carrito está vacío.');
            return;
        }

        // Comprobar si ha hecho log in
        const token = localStorage.getItem('token');

        if (!token) {
            alert('Debes iniciar sesión para realizar una compra.');
            window.location.href = 'login.html';
            return;
        }

        botonFinalizar.disabled = true;
        botonFinalizar.textContent = 'Procesando...';

        try {

            const items = carrito.map(producto => ({
                productoId: producto.productoId,
                cantidad: producto.cantidad
            }));

            await apiRequest('/pedidos', {
                method: 'POST',
                body: JSON.stringify({ items })
            });

            alert('¡Compra realizada correctamente!');

            vaciarCarrito();
            mostrarCarrito();

        } catch (error) {

            alert(error.message);

        } finally {

            botonFinalizar.disabled = false;
            botonFinalizar.textContent = 'Finalizar compra';

        }
    });
}
