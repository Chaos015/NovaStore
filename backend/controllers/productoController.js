
const Producto = require('../models/Producto');

// Obtener productos con búsqueda y filtro
const listarProductos = async (req, res) => {
    try {
        const { buscar, categoria } = req.query;

        // Construir filtros
        const filtros = {};

        if (buscar) {
            filtros.nombre = {
                $regex: buscar,
                $options: 'i'
            };
        }

        if (categoria) {
            filtros.categoria = categoria.toLowerCase();
        }

        // Buscar productos en MongoDB
        const productos = await Producto.find(filtros);

        res.status(200).json(productos);

    } catch (error) {
        console.error('Error al listar productos:', error);

        res.status(500).json({
            mensaje: 'Error al obtener los productos'
        });
    }
};

// Obtener un producto con su ID
const obtenerProducto = async (req, res) => {
    try {
        const producto = await Producto.findById(req.params.id);

        if (!producto) {
            return res.status(404).json({
                mensaje: 'Producto no encontrado'
            });
        }

        res.status(200).json(producto);

    } catch (error) {
        res.status(400).json({
            mensaje: 'ID de producto inválido'
        });
    }
};

// Crear un producto
const crearProducto = async (req, res) => {
    try {
        const {
            nombre,
            descripcion,
            precio,
            categoria,
            stock,
            imagen
        } = req.body;

        // Validar campos obligatorios
        if (
            !nombre ||
            !descripcion ||
            precio === undefined ||
            !categoria ||
            stock === undefined ||
            !imagen
        ) {
            return res.status(400).json({
                mensaje: 'Todos los campos son obligatorios'
            });
        }

        // Crear producto
        const nuevoProducto = await Producto.create({
            nombre,
            descripcion,
            precio,
            categoria,
            stock,
            imagen
        });

        res.status(201).json({
            mensaje: 'Producto creado correctamente',
            producto: nuevoProducto
        });

    } catch (error) {
        console.error('Error al crear producto:', error);

        res.status(400).json({
            mensaje: 'No se pudo crear el producto. Verifica los datos.'
        });
    }
};

// Actualizar un producto
const actualizarProducto = async (req, res) => {
    try {
        const {
            nombre,
            descripcion,
            precio,
            categoria,
            stock,
            imagen
        } = req.body;

        const datosActualizados = {
            nombre,
            descripcion,
            precio,
            categoria,
            stock,
            imagen
        };

        // Eliminar campos que no fueron enviados
        Object.keys(datosActualizados).forEach(campo => {
            if (datosActualizados[campo] === undefined) {
                delete datosActualizados[campo];
            }
        });

        const producto = await Producto.findByIdAndUpdate(
            req.params.id,
            datosActualizados,
            {
                new: true,
                runValidators: true
            }
        );

        if (!producto) {
            return res.status(404).json({
                mensaje: 'Producto no encontrado'
            });
        }

        res.status(200).json({
            mensaje: 'Producto actualizado correctamente',
            producto
        });

    } catch (error) {
        console.error('Error al actualizar producto:', error);

        res.status(400).json({
            mensaje: 'No se pudo actualizar el producto'
        });
    }
};

// Eliminar un producto
const eliminarProducto = async (req, res) => {
    try {
        const producto = await Producto.findByIdAndDelete(
            req.params.id
        );

        if (!producto) {
            return res.status(404).json({
                mensaje: 'Producto no encontrado'
            });
        }

        res.status(200).json({
            mensaje: 'Producto eliminado correctamente'
        });

    } catch (error) {
        res.status(400).json({
            mensaje: 'ID de producto inválido'
        });
    }
};

module.exports = {
    listarProductos,
    obtenerProducto,
    crearProducto,
    actualizarProducto,
    eliminarProducto
};
