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

// Cargar los pedidos del usuario
async function cargarMisPedidos() {

    const contenedor = document.getElementById('pedidos-container');

    if (!contenedor) return;

    // Comprobar a hecho log in
    if (!estaAutenticado()) {
        contenedor.innerHTML = `
            <p>Debes iniciar sesión para consultar tus pedidos.</p>
            <a href="login.html" class="btn-login">Iniciar sesión</a>
        `;
        return;
    }

    try {

        // Consultar los pedidos del usuario
        const pedidos = await apiRequest('/pedidos/mis-pedidos');

        if (pedidos.length === 0) {
            contenedor.innerHTML = '<p>Todavía no tienes pedidos.</p>';
            return;
        }

        // Mostrar los pedidos
        contenedor.innerHTML = pedidos.map(pedido => `
            <div class="cart-item">

                <div class="cart-item-info">

                    <h3>Pedido #${escaparHTML(pedido._id)}</h3>

                    <p>
                        Fecha:
                        ${new Date(pedido.fecha).toLocaleDateString()}
                    </p>

                    <p>
                        Estado:
                        ${escaparHTML(pedido.estado)}
                    </p>

                    <p>Productos:</p>

                    <ul>
                        ${pedido.items.map(item => `
                            <li>
                                ${escaparHTML(item.nombre)}
                                - ${item.cantidad} unidad(es)
                                - $${Number(item.precio * item.cantidad).toFixed(2)}
                            </li>
                        `).join('')}
                    </ul>

                    <strong>
                        Total: $${Number(pedido.total).toFixed(2)}
                    </strong>

                </div>

            </div>
        `).join('');

    } catch (error) {

        console.error('Error al cargar pedidos:', error);

        contenedor.innerHTML = `
            <p>No fue posible cargar tus pedidos.</p>
        `;
    }
}

// Ejecutar al abrir la página
cargarMisPedidos();
