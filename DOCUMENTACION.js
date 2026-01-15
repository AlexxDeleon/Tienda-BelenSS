/**
 * =====================================================================
 * DOCUMENTACIÓN GENERAL - TIENDA BELÉN
 * =====================================================================
 * 
 * Proyecto completo de gestión de inventario con React + Node.js
 * 
 * =====================================================================
 * ESTRUCTURA DEL PROYECTO
 * =====================================================================
 * 
 * PROYECTO/
 * ├── frontend/              (React + Vite)
 * │   ├── src/
 * │   │   ├── App.jsx               ✅ COMPONENTE PRINCIPAL
 * │   │   ├── components/
 * │   │   │   ├── Login.jsx         → Pantalla de autenticación
 * │   │   │   ├── Navbar.jsx        → Barra superior
 * │   │   │   ├── Footer.jsx        → Pie de página
 * │   │   │   ├── productosTable.jsx → TABLA DE PRODUCTOS (CRUD)
 * │   │   │   └── productoForm.jsx  → Modal de formulario
 * │   │   ├── services/
 * │   │   │   ├── authService.js    → Login (POST /auth/login)
 * │   │   │   └── productosService.js → CRUD (GET, POST, PUT, PATCH)
 * │   │   └── styles.css            → Estilos CSS globales
 * │   └── package.json
 * │
 * └── backend/               (Node.js + Express)
 *     ├── src/
 *     │   ├── index.js               ✅ SERVIDOR PRINCIPAL
 *     │   ├── controllers/
 *     │   │   ├── authController.js  → Login (genera JWT)
 *     │   │   └── productosController.js → Operaciones CRUD
 *     │   ├── routes/
 *     │   │   ├── auth.js            → POST /auth/login
 *     │   │   └── productos.js       → Rutas de productos
 *     │   └── db/
 *     │       └── connection.js      → Conexión MySQL
 *     └── package.json
 * 
 * =====================================================================
 * FLUJO DE DATOS - EJEMPLO: CREAR PRODUCTO
 * =====================================================================
 * 
 * 1. Usuario hace click en "Agregar Producto"
 *    ↓ productosTable.jsx: setOpenForm(true)
 * 
 * 2. Se abre modal [productoForm.jsx]
 *    ↓ Usuario ingresa: nombre, precio, stock
 * 
 * 3. Click "Guardar"
 *    ↓ Llama handleGuardar()
 * 
 * 4. Llama crearProducto(data) [productosService.js]
 *    ↓ POST http://localhost:3000/productos
 *    ↓ Body: { nombre, precio, stock }
 *    ↓ Header: Authorization: Bearer <JWT>
 * 
 * 5. Backend recibe [productosController.js]
 *    ↓ CrearProducto(req, res)
 *    ↓ INSERT INTO productos VALUES (...)
 * 
 * 6. BD: Inserta fila en tabla "productos"
 *    ↓ Devuelve ID del nuevo producto
 * 
 * 7. Frontend recibe respuesta
 *    ↓ Muestra mensaje "Producto creado"
 *    ↓ Cierra modal
 *    ↓ Recarga tabla con fetchProductos()
 * 
 * 8. Tabla actualiza mostrando nuevo producto
 * 
 * =====================================================================
 * AUTENTICACIÓN - JWT
 * =====================================================================
 * 
 * JWT = JSON Web Token (token de autorización)
 * 
 * 1. LOGIN
 *    - Usuario ingresa email + password
 *    - Frontend POST /auth/login
 *    - Backend verifica en BD
 *    - Si válido → Backend genera JWT
 *    - JWT contiene: { id, email, nombre }
 *    - Frontend guarda en localStorage['auth_token']
 * 
 * 2. AUTORIZACIÓN (en cada petición)
 *    - Frontend agrega header: Authorization: Bearer <token>
 *    - Backend verifica que token sea válido
 *    - Si válido → permite acceso
 *    - Si inválido → error 401
 * 
 * 3. LOGOUT
 *    - Frontend elimina localStorage['auth_token']
 *    - Redirige a página de login
 * 
 * =====================================================================
 * API REST - ENDPOINTS PRINCIPALES
 * =====================================================================
 * 
 * AUTENTICACIÓN:
 * ┌─────────────────────────────────────────────────────────────┐
 * │ POST /auth/login                                            │
 * │ Body: { email, password }                                   │
 * │ Response: { token, user: { id, email, nombre } }           │
 * └─────────────────────────────────────────────────────────────┘
 * 
 * PRODUCTOS:
 * ┌─────────────────────────────────────────────────────────────┐
 * │ GET /productos                                              │
 * │ Devuelve: [ { id, nombre, precio, stock, estado }, ... ]   │
 * ├─────────────────────────────────────────────────────────────┤
 * │ POST /productos                                             │
 * │ Body: { nombre, precio, stock }                             │
 * │ Devuelve: { message, id }                                   │
 * ├─────────────────────────────────────────────────────────────┤
 * │ PUT /productos/:id                                          │
 * │ Body: { nombre, precio, stock }                             │
 * │ Devuelve: { message }                                       │
 * ├─────────────────────────────────────────────────────────────┤
 * │ PATCH /productos/:id/estado                                 │
 * │ Invierte estado: 1→0, 0→1                                   │
 * │ Devuelve: { message }                                       │
 * └─────────────────────────────────────────────────────────────┘
 * 
 * NOTA: Todas las peticiones a /productos requieren:
 *       Header: Authorization: Bearer <token>
 * 
 * =====================================================================
 * BASE DE DATOS - TABLAS
 * =====================================================================
 * 
 * TABLA: users (para login)
 * ┌──────────┬─────────────┬──────────────────────────────────┐
 * │ Campo    │ Tipo        │ Descripción                      │
 * ├──────────┼─────────────┼──────────────────────────────────┤
 * │ id       │ INT PRIMARY │ Identificador único              │
 * │ email    │ VARCHAR     │ Email para login (único)         │
 * │ password │ VARCHAR     │ Contraseña                       │
 * │ nombre   │ VARCHAR     │ Nombre del usuario               │
 * └──────────┴─────────────┴──────────────────────────────────┘
 * 
 * TABLA: productos (inventario)
 * ┌──────────┬─────────────┬──────────────────────────────────┐
 * │ Campo    │ Tipo        │ Descripción                      │
 * ├──────────┼─────────────┼──────────────────────────────────┤
 * │ id       │ INT PRIMARY │ Identificador único              │
 * │ nombre   │ VARCHAR     │ Nombre del producto              │
 * │ precio   │ DECIMAL     │ Precio unitario                  │
 * │ stock    │ INT         │ Cantidad disponible              │
 * │ estado   │ BOOLEAN     │ Activo (1) / Inactivo (0)       │
 * └──────────┴─────────────┴──────────────────────────────────┘
 * 
 * =====================================================================
 * CÓMO USAR EL PROYECTO
 * =====================================================================
 * 
 * 1. INICIAR BACKEND:
 *    cd backend
 *    npm install
 *    npm start
 *    → Corre en http://localhost:3000
 * 
 * 2. INICIAR FRONTEND:
 *    cd frontend
 *    npm install
 *    npm run dev
 *    → Corre en http://localhost:5173
 * 
 * 3. CREAR BD (MySQL):
 *    CREATE DATABASE tienda_belen;
 *    
 *    CREATE TABLE users (
 *      id INT PRIMARY KEY AUTO_INCREMENT,
 *      email VARCHAR(100) UNIQUE,
 *      password VARCHAR(100),
 *      nombre VARCHAR(100)
 *    );
 *    
 *    CREATE TABLE productos (
 *      id INT PRIMARY KEY AUTO_INCREMENT,
 *      nombre VARCHAR(100),
 *      precio DECIMAL(10,2),
 *      stock INT,
 *      estado BOOLEAN DEFAULT 1
 *    );
 * 
 * 4. INSERTAR USUARIO DE PRUEBA:
 *    INSERT INTO users (email, password, nombre)
 *    VALUES ('test@example.com', 'password123', 'Juan Pérez');
 * 
 * =====================================================================
 * PUNTOS IMPORTANTES
 * =====================================================================
 * 
 * ✅ AUTENTICACIÓN:
 *    - El JWT se guarda en localStorage
 *    - Se envía en el header Authorization de cada petición
 *    - Válido por 8 horas
 * 
 * ✅ ERRORES COMUNES:
 *    - "Failed to fetch" → Backend no está corriendo (port 3000)
 *    - "CORS error" → El backend no tiene CORS habilitado
 *    - "401 Unauthorized" → Token expirado o inválido
 *    - "404 Not Found" → Ruta o recurso no existe
 * 
 * ✅ FEATURES DEL FRONTEND:
 *    - Login con validaciones (email, contraseña mínima 6 caracteres)
 *    - Navbar responsive (mobile + desktop)
 *    - Tabla con estilos Material-UI
 *    - Productos con stock = 0 se muestran como "Sin Stock" en rojo
 *    - Animaciones suaves en botones e iconos
 *    - Notificaciones (snackbar) de éxito/error
 * 
 * ✅ OPERACIONES CRUD:
 *    CREATE: Click "Agregar Producto" → llena formulario → POST
 *    READ: Al cargar página → GET /productos
 *    UPDATE: Click "Editar" → modifica campos → PUT
 *    DELETE: Click "Cambiar Estado" → invierte estado → PATCH
 * 
 * =====================================================================
 * ARCHIVOS CLAVE A REVISAR
 * =====================================================================
 * 
 * Frontend:
 * 📄 [App.jsx]                    - Lógica principal + routing
 * 📄 [productosService.js]        - API calls (CRUD)
 * 📄 [productosTable.jsx]         - Tabla e interacciones
 * 📄 [Login.jsx]                  - Autenticación
 * 
 * Backend:
 * 📄 [index.js]                   - Servidor Express
 * 📄 [authController.js]          - JWT + login
 * 📄 [productosController.js]     - Operaciones BD
 * 📄 [productos.js]               - Rutas REST
 * 
 * =====================================================================
 */
