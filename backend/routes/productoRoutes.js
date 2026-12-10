
const express = require('express');
const router = express.Router();

// Importar funciones del controlador
const {
    listarProductos,
    obtenerProducto,
    crearProducto,
    actualizarProducto,
    eliminarProducto
} = require('../controllers/productoController');

// Importar middlewares de seguridad
const {
    verificarToken,
    verificarAdmin
} = require('../middlewares/authMiddleware');

// Rutas públicas
router.get('/', listarProductos);
router.get('/:id', obtenerProducto);

// Rutas exclusivas para administradores
router.post('/', verificarToken, verificarAdmin, crearProducto);
router.put('/:id', verificarToken, verificarAdmin, actualizarProducto);
router.delete('/:id', verificarToken, verificarAdmin, eliminarProducto);

module.exports = router;
