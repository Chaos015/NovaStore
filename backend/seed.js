
require('dotenv').config();

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const Usuario = require('./models/Usuario');
const Producto = require('./models/Producto');
const Pedido = require('./models/Pedido');

const cargarDatos = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);

        console.log('Conectado a MongoDB');

        // Limpiar los datos anteriores de NovaStore
        await Usuario.deleteMany({});
        await Producto.deleteMany({});
        await Pedido.deleteMany({});

        // Crear contraseñas encriptadas
        const passwordAdmin = await bcrypt.hash('Admin123*', 10);
        const passwordCliente = await bcrypt.hash('Cliente123*', 10);

        // Crear administrador y cliente
        await Usuario.create([
            {
                nombre: 'Administrador NovaStore',
                email: 'admin@novastore.com',
                password: passwordAdmin,
                rol: 'admin'
            },
            {
                nombre: 'Cliente de prueba',
                email: 'cliente@novastore.com',
                password: passwordCliente,
                rol: 'cliente'
            }
        ]);

        // Productos iniciales
        const productos = [
            {
                nombre: 'Laptop Lenovo IdeaPad',
                descripcion: 'Laptop ideal para estudio y trabajo.',
                precio: 650,
                categoria: 'laptops',
                stock: 10,
                imagen: 'https://placehold.co/600x400?text=Laptop+Lenovo'
            },
            {
                nombre: 'Laptop HP Pavilion',
                descripcion: 'Laptop para productividad y entretenimiento.',
                precio: 750,
                categoria: 'laptops',
                stock: 8,
                imagen: 'https://placehold.co/600x400?text=Laptop+HP'
            },
            {
                nombre: 'Mouse Logitech G203',
                descripcion: 'Mouse óptico para uso diario y videojuegos.',
                precio: 35,
                categoria: 'accesorios',
                stock: 25,
                imagen: 'https://placehold.co/600x400?text=Mouse+Logitech'
            },
            {
                nombre: 'Teclado mecánico RGB',
                descripcion: 'Teclado mecánico con iluminación RGB.',
                precio: 80,
                categoria: 'accesorios',
                stock: 15,
                imagen: 'https://placehold.co/600x400?text=Teclado+RGB'
            },
            {
                nombre: 'Audífonos inalámbricos',
                descripcion: 'Audífonos Bluetooth con sonido estéreo.',
                precio: 55,
                categoria: 'audio',
                stock: 20,
                imagen: 'https://placehold.co/600x400?text=Audifonos'
            },
            {
                nombre: 'Monitor Samsung 24 pulgadas',
                descripcion: 'Monitor Full HD para trabajo y entretenimiento.',
                precio: 180,
                categoria: 'monitores',
                stock: 7,
                imagen: 'https://placehold.co/600x400?text=Monitor+Samsung'
            }
        ];

        await Producto.insertMany(productos);

        console.log('Datos iniciales cargados correctamente');
        console.log('Administrador: admin@novastore.com');
        console.log('Cliente: cliente@novastore.com');

    } catch (error) {
        console.error('Error al cargar los datos:', error);

    } finally {
        await mongoose.connection.close();
    }
};

cargarDatos();
