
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

        // Limpiar los datos anteriores
        await Usuario.deleteMany({});
        await Producto.deleteMany({});
        await Pedido.deleteMany({});

        // Contraseñas encriptadas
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
                imagen: 'https://i5.walmartimages.com/seo/Lenovo-IdeaPad-Slim-3-15-Laptop-AMD-Ryzen-3-8GB-RAM-256GB-SSD-Artic-Grey-3-Months-of-Microsoft-365-Personal-included_7953cac8-b606-40c8-9db1-722d9ab37b50.5b36b97cda83d6830df2c5c904c9b467.jpeg?odnHeight=768&odnWidth=768&odnBg=FFFFFF'
            },
            {
                nombre: 'Laptop HP Pavilion',
                descripcion: 'Laptop para productividad y entretenimiento.',
                precio: 750,
                categoria: 'laptops',
                stock: 8,
                imagen: 'https://i5.walmartimages.com/seo/HP-Pavilion-13-Laptop-13-3-FHD-Intel-Core-i3-8145U-Intel-UHD-Graphics-620-128GB-SSD-8GB-SDRAM-Fingerprint-reader-13-an0031wm_906cf222-d138-430a-8146-d129b0cca3a2_2.f838f300a6e31f50074faf4091a1da7b.jpeg'
            },
            {
                nombre: 'Mouse Logitech G203',
                descripcion: 'Mouse óptico para uso diario y videojuegos.',
                precio: 35,
                categoria: 'accesorios',
                stock: 25,
                imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQjF_aTjiFKo7iIk_852NkMTbSYDtdgomvh1XvPZizej5BOtSMP47Lne0Ox&s=10'
            },
            {
                nombre: 'Teclado mecánico RGB',
                descripcion: 'Teclado mecánico con iluminación RGB.',
                precio: 80,
                categoria: 'accesorios',
                stock: 15,
                imagen: 'https://i.ebayimg.com/images/g/T6YAAeSw2CZrAtBO/s-l1200.png'
            },
            {
                nombre: 'Audífonos inalámbricos',
                descripcion: 'Audífonos Bluetooth con sonido estéreo.',
                precio: 55,
                categoria: 'audio',
                stock: 20,
                imagen: 'https://cdn.shopify.com/s/files/1/0829/6543/0527/files/ST-H52783_ONE_AUDIFONO_ON_EAR_NEGRO_PROD_3.jpg?v=1784148025'
            },
            {
                nombre: 'Monitor Samsung 24 pulgadas',
                descripcion: 'Monitor Full HD para trabajo y entretenimiento.',
                precio: 180,
                categoria: 'monitores',
                stock: 7,
                imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTck7kTdxtRhGt4wk68-wzetKQt1YWUbGlu_QZJZ8mnzvsyBAmzJu-2EjAj&s=10'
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
