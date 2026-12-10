
const Pedido = require('../models/Pedido');
const Producto = require('../models/Producto');

// Crear un pedido
const crearPedido = async (req, res) => {
    try {
        const { items } = req.body;

        // Validar que existan productos en el pedido
        if (!Array.isArray(items) || items.length === 0) {
            return res.status(400).json({
                mensaje: 'El pedido debe contener al menos un producto'
            });
        }

        let total = 0;
        const productosPedido = [];

        // Validar productos ycalcular el total desde MongoDB
        for (const item of items) {
            const { productoId, cantidad } = item;

            if (
                !productoId ||
                !Number.isInteger(cantidad) ||
                cantidad < 1
            ) {
                return res.status(400).json({
                    mensaje: 'Producto o cantidad inválidos'
                });
            }

            const producto = await Producto.findById(productoId);

            if (!producto) {
                return res.status(404).json({
                    mensaje: 'Uno de los productos no existe'
                });
            }

            if (producto.stock < cantidad) {
                return res.status(400).json({
                    mensaje: `Stock insuficiente para ${producto.nombre}`
                });
            }

            productosPedido.push({
                producto: producto._id,
                nombre: producto.nombre,
                precio: producto.precio,
                cantidad
            });

            total += producto.precio * cantidad;
        }

        // Descontar el stock de cada producto
        for (const item of productosPedido) {
            const actualizado = await Producto.findOneAndUpdate(
                {
                    _id: item.producto,
                    stock: { $gte: item.cantidad }
                },
                {
                    $inc: { stock: -item.cantidad }
                },
                { new: true }
            );

            if (!actualizado) {
                // Devolver el stock descontado anteriormente
                for (const anterior of productosPedido) {
                    if (anterior === item) break;

                    await Producto.updateOne(
                        { _id: anterior.producto },
                        { $inc: { stock: anterior.cantidad } }
                    );
                }

                return res.status(400).json({
                    mensaje: 'El stock cambió. Intenta nuevamente.'
                });
            }
        }

        // Guardar el pedido
        const nuevoPedido = await Pedido.create({
            usuario: req.usuario.id,
            items: productosPedido,
            total
        });

        res.status(201).json({
            mensaje: 'Pedido creado correctamente',
            pedido: nuevoPedido
        });

    } catch (error) {
        console.error('Error al crear pedido:', error);

        res.status(500).json({
            mensaje: 'Error al crear el pedido'
        });
    }
};

// Consultar los pedidos del cliente autenticado
const misPedidos = async (req, res) => {
    try {
        const pedidos = await Pedido.find({
            usuario: req.usuario.id
        }).sort({ fecha: -1 });

        res.status(200).json(pedidos);

    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al consultar tus pedidos'
        });
    }
};

// Consultando todos los pedidos (admin)
const listarPedidos = async (req, res) => {
    try {
        const pedidos = await Pedido.find()
            .populate('usuario', 'nombre email')
            .sort({ fecha: -1 });

        res.status(200).json(pedidos);

    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al consultar los pedidos'
        });
    }
};

// Actualizando el estado de un pedido (admin))
const actualizarEstado = async (req, res) => {
    try {
        const { estado } = req.body;

        const estadosPermitidos = [
            'pendiente',
            'enviado',
            'entregado'
        ];

        if (!estadosPermitidos.includes(estado)) {
            return res.status(400).json({
                mensaje: 'Estado de pedido inválido'
            });
        }

        const pedido = await Pedido.findByIdAndUpdate(
            req.params.id,
            { estado },
            { new: true, runValidators: true }
        );

        if (!pedido) {
            return res.status(404).json({
                mensaje: 'Pedido no encontrado'
            });
        }

        res.status(200).json({
            mensaje: 'Estado actualizado correctamente',
            pedido
        });

    } catch (error) {
        res.status(400).json({
            mensaje: 'No se pudo actualizar el estado'
        });
    }
};

module.exports = {
    crearPedido,
    misPedidos,
    listarPedidos,
    actualizarEstado
};
