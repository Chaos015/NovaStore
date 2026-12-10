
let listaProductos = [];
let categoriaActual = '';

// Obtener los productos desde la API
async function cargarProductos() {
    const contenedor = document.getElementById('products-container');

    try {
        contenedor.innerHTML = '<p>Cargando productos...</p>';

        listaProductos = await apiRequest('/productos');

        mostrarProductos();

    } catch (error) {
        contenedor.innerHTML = `
            <p>No se pudieron cargar los productos.
            Intenta nuevamente.</p>
        `;
    }
}

// Mostrar los productos en pantalla
function mostrarProductos() {
    const contenedor = document.getElementById('products-container');
    const buscador = document.getElementById('buscador');

    const textoBusqueda = buscador.value.toLowerCase();

    // Aplicar búsqueda y filtro de categoría
    const productosFiltrados = listaProductos.filter(producto => {

        const coincideNombre = producto.nombre
            .toLowerCase()
            .includes(textoBusqueda);

        const coincideCategoria = categoriaActual === '' ||
            producto.categoria === categoriaActual;

        return coincideNombre && coincideCategoria;
    });

    
    if (productosFiltrados.length === 0) {
        contenedor.innerHTML = '<p>No se encontraron productos.</p>';
        return;
    }

    // Crear las tarjetas
    contenedor.innerHTML = productosFiltrados.map(producto => `
        <article class="product-card">

            <img
                src="${escaparHTML(producto.imagen)}"
                alt="${escaparHTML(producto.nombre)}"
                onerror="this.src='https://placehold.co/600x400?text=Sin+imagen'"
            >

            <div class="product-info">

                <h3>${escaparHTML(producto.nombre)}</h3>

                <p>${escaparHTML(producto.descripcion)}</p>

                <div class="product-price">
                    $${Number(producto.precio).toFixed(2)}
                </div>

                <p>Disponibles: ${producto.stock}</p>

                <button
                    class="btn-add-cart"
                    data-producto-id="${escaparHTML(producto._id)}"
                    ${producto.stock === 0 ? 'disabled' : ''}
                >
                    ${producto.stock === 0 ? 'Agotado' : 'Agregar al carrito'}
                </button>

            </div>

        </article>
    `).join('');

    // Conectar los botones del carrito
    contenedor.querySelectorAll('.btn-add-cart').forEach(boton => {

        boton.addEventListener('click', () => {

            const producto = listaProductos.find(
                p => p._id === boton.dataset.productoId
            );

            if (producto) {
                agregarAlCarrito(producto);
            }

        });

    });
}

// Evitar interpretar datos de productos como HTML
function escaparHTML(valor) {
    return String(valor).replace(/[&<>"']/g, caracter => {
        const entidades = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        };

        return entidades[caracter];
    });
}

// Buscar productos mientras escribimos
document.getElementById('buscador').addEventListener('input', mostrarProductos);

// Filtrar por categoría
document.querySelectorAll('.category-btn').forEach(boton => {

    boton.addEventListener('click', () => {

        categoriaActual = boton.dataset.category;

        // Actualizar botón seleccionado
        document.querySelectorAll('.category-btn').forEach(btn => {
            btn.classList.remove('active');
        });

        boton.classList.add('active');

        mostrarProductos();
    });

});

// Cargar los productos
cargarProductos();
