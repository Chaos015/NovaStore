
require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

// Inicializando Express
const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Fotosdesde uploads
app.use('/uploads', express.static('uploads'));

// Ruta inicial para comprobar el servidor
app.get('/', (req, res) => {
    res.json({
        mensaje: 'Bienvenido a NovaStore API'
    });
});

// Puerto
const PORT = process.env.PORT || 3000;

// Conectar MongoDB y iniciar servidor
mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log('Conectado a MongoDB');

        app.listen(PORT, () => {
            console.log(`Servidor corriendo en http://localhost:${PORT}`);
        });
    })
    .catch((error) => {
        console.error('Error al conectar con MongoDB:', error.message);
    });

// Rutas de autenticación
const authRoutes = require('./routes/authRoutes');
app.use('/auth', authRoutes);

// Rutas de productos
const productoRoutes = require('./routes/productoRoutes');
app.use('/productos', productoRoutes);

// Rutas de pedidos
const pedidoRoutes = require('./routes/pedidoRoutes');
app.use('/pedidos', pedidoRoutes);