# Guía de Configuración Inicial - Tienda Belén

Sigue estos pasos para configurar el proyecto en tu máquina local.

---

## Paso 1: Clonar Repositorio

```bash
git clone https://github.com/tuusuario/tienda-belen.git
cd tienda-belen
```

---

## Paso 2: Crear Base de Datos MySQL

### Opción A: Usando archivo `setup.sql` (Recomendado)

```bash
# En la raíz del proyecto backend
mysql -u root -p < setup.sql
```

Cuando pida contraseña, ingresa tu contraseña de MySQL.

### Opción B: Manualmente en MySQL Workbench

```sql
CREATE DATABASE tienda_belen;
USE tienda_belen;

CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(100) NOT NULL,
  nombre VARCHAR(100) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE productos (
  id INT PRIMARY KEY AUTO_INCREMENT,
  nombre VARCHAR(100) NOT NULL,
  precio DECIMAL(10,2) NOT NULL,
  stock INT DEFAULT 0,
  estado BOOLEAN DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Usuario Admin
INSERT INTO users (email, password, nombre) 
VALUES ('admin@tiendabelen.com', 'PokyFut', 'Dago');

-- Productos ejemplo
INSERT INTO productos (nombre, precio, stock, estado) VALUES
('Laptop Dell', 1200.00, 5, 1),
('Mouse Inalámbrico', 25.00, 15, 1),
('Teclado Mecánico', 75.00, 0, 1),
('Monitor LG 24"', 300.00, 3, 1);
```

---

## 🔧 Paso 3: Configurar Backend

### 3.1 Instalar dependencias

```bash
cd backend
npm install
```

### 3.2 Crear archivo `.env`

Copia el contenido de `.env.example` y crea un nuevo archivo `.env`:

```bash
# En Windows (PowerShell)
Copy-Item .env.example .env

# En Linux/Mac
cp .env.example .env
```

Luego edita `.env` con tus credenciales reales:

```env
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=tu_contraseña_mysql_aqui
DB_NAME=tienda_belen
JWT_SECRET=una_clave_super_secreta_muy_larga
```

⚠️ **IMPORTANTE**: 
- NO comitear `.env` a GitHub
- Cambiar `JWT_SECRET` por algo único
- Usar contraseña segura en producción

### 3.3 Iniciar servidor

```bash
npm start
```

✅ Deberías ver: `API Tienda Belén escuchando en puerto 3000`

---

## 💻 Paso 4: Configurar Frontend

### 4.1 Instalar dependencias

```bash
cd frontend
npm install
```

### 4.2 Iniciar servidor de desarrollo

```bash
npm run dev
```

✅ Abre http://localhost:5173 en tu navegador

---

## 🔐 Paso 5: Login

Las credenciales de acceso serán proporcionadas por el administrador del proyecto.

⚠️ **NO** compartas credenciales en mensajes de texto o correos inseguros.

---

## Checklist Final

- [ ] Base de datos `tienda_belen` creada
- [ ] Backend instalado (`npm install`)
- [ ] Archivo `.env` creado en `backend/`
- [ ] Backend corriendo en `http://localhost:3000`
- [ ] Frontend instalado (`npm install`)
- [ ] Frontend corriendo en `http://localhost:5173`
- [ ] Login exitoso con email admin
- [ ] Tabla de productos visible

---

## Próximos Pasos

1. **Agregar más usuarios**:
   ```sql
   INSERT INTO users (email, password, nombre) 
   VALUES ('usuario@example.com', 'contraseña', 'Nombre');
   ```

2. **Crear productos**:
   - Click "Agregar Producto"
   - Llena nombre, precio, stock
   - Click "Guardar"

3. **Cambiar estado**:
   - Click "Cambiar Estado" en tabla
   - Invierte entre Activo/Inactivo

4. **Editar producto**:
   - Click "Editar" en tabla
   - Modifica valores
   - Click "Guardar"

---

## Problemas Comunes

### Error: "connection refused" en backend
**Solución**: Verifica que MySQL esté corriendo
```bash
# Windows
net start MySQL80

# Mac (Homebrew)
brew services start mysql

# Linux
sudo service mysql start
```

### Error: "Failed to fetch"
**Solución**: Backend no está corriendo. Ejecuta `npm start` en carpeta backend.

### Error: "Cannot find module"
**Solución**: Instala dependencias
```bash
npm install
```

### Port 3000 ya está en uso
**Solución**: Cambia el puerto en `.env`:
```env
PORT=3001
```

---

## Contacto

Si tienes problemas, revisa:
1. [README.md](README.md) - Guía general
2. [DOCUMENTACION.js](DOCUMENTACION.js) - Documentación técnica
3. Logs en consola del backend/frontend

---

¡Listo! Tu sistema está funcionando. ¡A gestionar inventario!
