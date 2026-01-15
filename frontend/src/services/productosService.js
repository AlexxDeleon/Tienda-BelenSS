/**
 * ============================================
 * PRODUCTOSSERVICE.JS - CRUD DE PRODUCTOS
 * ============================================
 * 
 * Maneja toda la comunicación con el backend.
 * Realiza operaciones CRUD (Create, Read, Update, Delete) en la tabla de productos.
 * 
 * API ENDPOINT: http://localhost:3000/productos
 */

const API_URL = "http://localhost:3000/productos";

/**
 * FUNCIÓN AUXILIAR: authHeaders()
 * 
 * Extrae el JWT de localStorage y lo convierte en header HTTP
 * 
 * JWT es obligatorio para todas las peticiones
 * Backend lo valida para autorizar acceso
 * 
 * @returns {Object} { Authorization: "Bearer <token>" } o {}
 */
function authHeaders() {
  const token = localStorage.getItem('auth_token');
  return token ? { Authorization: `Bearer ${token}` } : {};
}

/**
 * FUNCIÓN AUXILIAR: handleResponse()
 * 
 * Valida respuestas HTTP
 * Si hay error → lanza excepción
 * Si es exitosa → parsea JSON
 * 
 * @param {Response} res - Respuesta de fetch
 * @returns {Promise<Object>} Datos JSON parseados
 * @throws {Error} Si HTTP status es error
 */
async function handleResponse(res) {
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}: ${res.statusText}`);
  }
  return await res.json();
}

/**
 * OPERACIÓN: GET - OBTENER TODOS LOS PRODUCTOS
 * 
 * @returns {Promise<Array>} Lista de productos de la BD
 * 
 * EJEMPLO RESPUESTA:
 * [
 *   { id: 1, nombre: "Laptop", precio: 1200, stock: 5, estado: true },
 *   { id: 2, nombre: "Mouse", precio: 25, stock: 0, estado: true }
 * ]
 */
export async function fetchProductos() {
  console.log("[API] GET", API_URL);
  const res = await fetch(API_URL);
  const data = await handleResponse(res);
  console.log("[API] GET response:", res.status, data);
  if (!res.ok) throw new Error(data?.error || `GET ${res.status}`);
  return data;
}

/**
 * OPERACIÓN: POST - CREAR NUEVO PRODUCTO
 * 
 * @param {Object} producto - { nombre, precio, stock }
 * @returns {Promise<Object>} Producto creado con ID
 * 
 * FLUJO:
 * 1. Componente enviaBotón "Agregar Producto"
 * 2. Se abre formulario modal
 * 3. Usuario ingresa datos
 * 4. Esta función POST a backend
 * 5. Backend inserta en BD
 * 6. Tabla se refresca con fetchProductos()
 */
export async function crearProducto(producto) {
  console.log("[API] POST", API_URL, producto);
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...authHeaders() },
    body: JSON.stringify(producto),
  });
  const data = await handleResponse(res);
  console.log("[API] POST response:", data);
  return data;
}

/**
 * OPERACIÓN: PUT - ACTUALIZAR PRODUCTO EXISTENTE
 * 
 * @param {number} id - ID del producto a actualizar
 * @param {Object} producto - { nombre, precio, stock }
 * @returns {Promise<Object>} Producto actualizado
 * 
 * FLUJO:
 * 1. Usuario hace click en "Editar"
 * 2. Se abre modal con datos actuales del producto
 * 3. Usuario modifica valores
 * 4. Esta función PUT a backend
 * 5. Backend actualiza en BD
 * 6. Tabla se refresca
 */
export async function actualizarProducto(id, producto) {
  console.log("[API] PUT", `${API_URL}/${id}`, producto);
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json", ...authHeaders() },
    body: JSON.stringify(producto),
  });
  const data = await handleResponse(res);
  console.log("[API] PUT response:", data);
  return data;
}

/**
 * OPERACIÓN: PATCH - CAMBIAR ESTADO DEL PRODUCTO
 * 
 * @param {number} id - ID del producto
 * @returns {Promise<Object>} Producto con estado modificado
 * 
 * FLUJO:
 * 1. Usuario hace click en "Cambiar Estado"
 * 2. Se pide confirmación con alert
 * 3. Esta función PATCH a backend
 * 4. Backend invierte el estado (true→false, false→true)
 * 5. Tabla se refresca
 * 
 * NOTA: Si stock = 0, se muestra como "Sin Stock" en la tabla (frontend)
 */
export async function cambiarEstadoProducto(id) {
  const url = `${API_URL}/${id}/estado`;
  console.log("[API] PATCH", url);
  const res = await fetch(url, { method: "PATCH" });
  const data = await handleResponse(res);
  console.log("[API] PATCH response:", res.status, data);
  return data;
}