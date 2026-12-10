
const express = require('express');

const router = express.Router();

const {
    registrar,
    login
} = require('../controllers/authController');

// POST: Registrar un cliente
router.post('/registro', registrar);

// POST: Iniciar sesión
router.post('/login', login);

module.exports = router;
