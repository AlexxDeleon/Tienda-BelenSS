/**
 * ============================================
 * INDEX.JS - SERVIDOR PRINCIPAL
 * ============================================
 * 
 * Este es el punto de entrada del backend.
 * Crea un servidor Express que escucha en puerto 3000.
 * Maneja todas las peticiones HTTP del frontend.
 * 
 * RESPONSABILIDADES:
 * - Configurar middleware (CORS, JSON)
 * - Registrar rutas (/productos, /auth)
 * - Iniciar servidor en puerto 3000
 * 
 * FLUJO:
 * 1. Crea aplicación Express
 * 2. Habilita CORS (permite peticiones desde frontend)
 * 3. Configura parser JSON
 * 4. Registra rutas
 * 5. Inicia servidor
 */

const express = require("express");
const cors = require("cors");

const app = express();

/**
 * MIDDLEWARE: CORS
 * Permite peticiones HTTP desde el frontend (http://localhost:5173)
 * Sin esto, navegadores bloquerían las peticiones por seguridad
 */
app.use(cors());

/**
 * MIDDLEWARE: JSON Parser
 * Convierte el body de peticiones HTTP en objetos JavaScript
 */
app.use(express.json());

/**
 * RUTA DE SALUD
 * Simpleísimo GET para verificar que el servidor está vivo
 */
app.get("/", (req, res) => {
  res.send("API Tienda Belén funcionando");
});

/**
 * RUTAS DE PRODUCTOS
 * Todas las operaciones CRUD sobre productos
 * Prefijo: /productos
 * 
 * Métodos disponibles:
 * GET    /productos           → Listar todos
 * POST   /productos           → Crear nuevo
 * PUT    /productos/:id       → Actualizar
 * PATCH  /productos/:id/estado → Cambiar estado
 */
const productosRoutes = require("./routes/productos");
app.use("/productos", productosRoutes);

/**
 * RUTAS DE AUTENTICACIÓN
 * Maneja login de usuarios
 * Prefijo: /auth
 * 
 * Métodos disponibles:
 * POST /auth/login → Autentica y devuelve JWT
 */
const authRoutes = require("./routes/auth");
app.use("/auth", authRoutes);

// Puerto donde el servidor escucha
// Puede cambiar con variable de entorno PORT
const PORT = process.env.PORT || 3000;

const server = app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

process.on("SIGINT", () => {
  server.close(() => process.exit(0));
});

module.exports = app;