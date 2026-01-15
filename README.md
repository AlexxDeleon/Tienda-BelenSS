# 🛒 Tienda Belén - Sistema de Gestión de Inventario

Sistema integral de gestión de inventario y productos desarrollado con **React + Vite** (frontend) y **Node.js + Express** (backend).

## Características

 **Autenticación JWT** - Login seguro con tokens  
 **CRUD Completo** - Crear, leer, actualizar y cambiar estado de productos  
 **Responsive Design** - Funciona en desktop y móvil  
 **Tabla Interactiva** - Material-UI con animaciones suaves  
 **Validaciones** - Email, contraseña, campos requeridos  
 **Notificaciones** - Mensajes de éxito y error  
 **Navbar Dinámico** - Muestra datos del usuario autenticado  
 **Estado de Stock** - Productos sin stock se marcan automáticamente  

---

## 📋 Requisitos Previos

- **Node.js** v14+ y **npm**
- **MySQL** 5.7+
- **Git** (opcional, para clonar)

---

## 🚀 Instalación y Configuración

### 1️⃣ Crear Base de Datos

Conecta a MySQL y ejecuta:

```sql
CREATE DATABASE tienda_belen;
USE tienda_belen;

CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(100) NOT NULL,
  nombre VARCHAR(100) NOT NULL
);

CREATE TABLE productos (
  id INT PRIMARY KEY AUTO_INCREMENT,
  nombre VARCHAR(100) NOT NULL,
  precio DECIMAL(10,2) NOT NULL,
  stock INT DEFAULT 0,
  estado BOOLEAN DEFAULT 1
);

-- Productos de ejemplo (opcional)
INSERT INTO productos (nombre, precio, stock, estado) VALUES
('Laptop', 1200.00, 5, 1),
('Mouse', 25.00, 15, 1),
('Teclado', 75.00, 0, 1),
('Monitor', 300.00, 3, 1);
```

### 2️⃣ Configurar Backend

```bash
cd backend
npm install
```

Crea archivo `.env` en la carpeta `backend/` (no se sube a GitHub):

```env
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=tu_contraseña_mysql
DB_NAME=tienda_belen
JWT_SECRET=tu_clave_super_secreta
```

**Inicia el servidor:**

```bash
npm start
```

✅ Backend corriendo en `http://localhost:3000`

### 3️⃣ Configurar Frontend

```bash
cd frontend
npm install
npm run dev
```

✅ Frontend corriendo en `http://localhost:5173`

---

## 🔐 Credenciales de Acceso

⚠️ **Las credenciales de acceso serán proporcionadas por el administrador**

No compartas tus credenciales en GitHub ni en comunicaciones públicas.

---

## 📱 Uso de la Aplicación

### Login
1. Abre `http://localhost:5173` en el navegador
2. Ingresa email y contraseña de admin
3. Haz click en "Entrar a Tienda Belén"

### Dashboard
- **Tabla de Productos** - Ver todos los productos con precio y stock
- **Agregar Producto** - Click en botón "➕ Agregar Producto"
- **Editar Producto** - Click en "Editar" en la fila del producto
- **Cambiar Estado** - Click en "Cambiar Estado" (Activo ↔ Inactivo)
- **Cerrar Sesión** - Avatar en navbar → "Cerrar sesión"

### Estados de Producto
- 🟢 **Activo** - Disponible para venta
- 🔴 **Inactivo** - No disponible
- 🟡 **Sin Stock** - 0 unidades (automático)

---

## 🏗️ Estructura del Proyecto

```
PROYECTO/
├── frontend/
│   ├── src/
│   │   ├── App.jsx                    # Componente principal
│   │   ├── components/
│   │   │   ├── Login.jsx              # Autenticación
│   │   │   ├── Navbar.jsx             # Barra de navegación
│   │   │   ├── productosTable.jsx     # Tabla CRUD
│   │   │   ├── productoForm.jsx       # Modal de formulario
│   │   │   └── Footer.jsx             # Pie de página
│   │   ├── services/
│   │   │   ├── authService.js         # Login
│   │   │   └── productosService.js    # API calls
│   │   └── styles.css                 # Estilos globales
│   └── package.json
│
├── backend/
│   ├── src/
│   │   ├── index.js                   # Servidor Express
│   │   ├── controllers/
│   │   │   ├── authController.js      # JWT + login
│   │   │   └── productosController.js # CRUD
│   │   ├── routes/
│   │   │   ├── auth.js                # Ruta /auth
│   │   │   └── productos.js           # Ruta /productos
│   │   └── db/
│   │       └── connection.js          # Conexión MySQL
│   ├── .env                           # Variables de entorno ⚠️ No subir a GitHub
│   └── package.json
│
├── DOCUMENTACION.js                   # Documentación técnica completa
└── README.md                          # Este archivo
```

---

## 🔌 API REST Endpoints

### Autenticación
```
POST /auth/login
Body: { email, password }
Response: { token, user: { id, email, nombre } }
```

### Productos (requieren JWT)
```
GET    /productos              → Listar todos
POST   /productos              → Crear nuevo
PUT    /productos/:id          → Actualizar
PATCH  /productos/:id/estado   → Cambiar estado
```

---

## 🛠️ Tecnologías Utilizadas

### Frontend
- **React 18** - Librería UI
- **Vite** - Bundler ultrarrápido
- **Material-UI** - Componentes UI profesionales
- **Fetch API** - HTTP requests

### Backend
- **Node.js** - Runtime JavaScript
- **Express** - Framework web
- **MySQL** - Base de datos relacional
- **JWT** - Autenticación segura
- **CORS** - Seguridad entre orígenes

---

## 📝 Variables de Entorno

**Backend `.env`** (crear manualmente, NO subir a GitHub):
```env
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=tu_contraseña
DB_NAME=tienda_belen
JWT_SECRET=tu_clave_super_secreta
```

**Frontend**: Las URLs de API están hardcodeadas en `services/productosService.js`

---

## ⚠️ Seguridad

### Para Producción:
1. ❌ **NO** subir archivos `.env` a GitHub
2. ✅ Crear `.env.example` con nombres de variables (sin valores)
3. ✅ Usar variables de entorno para contraseñas
4. ✅ Implementar bcrypt para hashear contraseñas
5. ✅ Usar HTTPS en lugar de HTTP
6. ✅ Cambiar `JWT_SECRET` por algo muy seguro

### .gitignore (Archivo recomendado)
```
node_modules/
.env
.env.local
.DS_Store
dist/
build/
*.log
```

---

## 🐛 Solución de Problemas

| Problema | Solución |
|----------|----------|
| "Failed to fetch" | Verifica que el backend esté corriendo en puerto 3000 |
| "CORS error" | El backend necesita `app.use(cors())` |
| "401 Unauthorized" | Token expirado o inválido. Login nuevamente |
| "Connection refused" | MySQL no está corriendo o credenciales incorrectas |
| "npm: command not found" | Instala Node.js desde https://nodejs.org |

---

## 📖 Documentación Completa

Para entender la arquitectura y flujo de datos en profundidad, revisa:

📄 **[DOCUMENTACION.js](DOCUMENTACION.js)** - Incluye:
- Flujo de datos de cada operación
- Explicación de JWT
- Estructura de base de datos
- Todos los endpoints

---

## 👨‍💻 Desarrollo

### Cambiar puerto del frontend
Edita `frontend/vite.config.js`:
```js
export default {
  server: {
    port: 3000  // Cambiar aquí
  }
}
```

### Cambiar URL del backend
Edita `frontend/src/services/productosService.js`:
```js
const API_URL = "http://tu-servidor:3000/productos";
```

### Agregar más usuarios
SQL:
```sql
INSERT INTO users (email, password, nombre) 
VALUES ('usuario@example.com', 'contraseña', 'Nombre Usuario');
```

---

## 📄 Licencia

Este proyecto es privado. Uso educativo y comercial autorizado.

---

## 📧 Contacto

Para preguntas o soporte, contacta al equipo de desarrollo.

---

**Última actualización**: Enero 14, 2026  
**Versión**: 1.0.0
