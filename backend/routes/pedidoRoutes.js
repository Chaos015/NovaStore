
const express = require('express');
const router = express.Router();

// Importando funciones del controlador
const {
    crearPedido,
    misPedidos,
    listarPedidos,
    actualizarEstado
} = require('../controllers/pedidoController');

// Importando middleware de seguridad
const {
    verificarToken,
    verificarAdmin
} = require('../middlewares/authMiddleware');

// Creando un pedido (usuario autenticado)
router.post('/', verificarToken, crearPedido);

// Consultando los pedidos del usuario autenticado
router.get('/mis-pedidos', verificarToken, misPedidos);

// Consultando todos los pedidos (admin)
router.get('/', verificarToken, verificarAdmin, listarPedidos);

// Actualizando estado de un pedido (admin)
router.put('/:id/estado', verificarToken, verificarAdmin, actualizarEstado);

module.exports = router;
