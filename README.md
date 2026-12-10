#   Projecto Final

# NovaStore — Instalación

### 1. Instalar dependencias
Desde la carpeta `backend`, ejecuta:

```bash
npm install
```

### 2. Configurar variables de entorno
Crea un archivo `.env` en `backend` con las variables necesarias (`PORT`, `MONGODB_URI` y `JWT_SECRET`).

### 3. Cargar datos iniciales

```bash
npm run seed
```

### 4. Iniciar el servidor

```bash
npm run dev
```

El servidor es `http://localhost:3000`.

### 5. Abrir la tienda
Abre `frontend/index.html` con Live Server en Visual Studio Code.




Administrador:
admin@novastore.com

Password:
Admin123*

Usario de Prueba:
prueba@novastore.com

Password:
Prueba123*

Lista de endpoints:

Método
Endpoint 
Función 

POST 
/auth/registro 
Registrar usuario 

POST 
/auth/login 
Iniciar sesión 

GET 
/productos 
Listar productos

POST 
/productos 
Crear producto 

PUT 
/productos/:id 
Editar producto 

DELETE 
/productos/:id 
Eliminar producto 

POST 
/pedidos 
Crear pedido 

GET 
/pedidos 
Listar todos los pedidos (admin) 

GET 
/pedidos/mis-pedidos 
Consultar pedidos propios 

PUT 
/pedidos/:id/estado 
Actualizar estado (admin) 



1 Autenticación y usuarios:
Emile Peralta

2 Productos y catálogo:
Emile Peralta

3 Carrito y pedidos:
Emile Peralta

4 Panel de administración y documentación
Emile Peralta