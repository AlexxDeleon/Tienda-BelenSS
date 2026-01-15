/**
 * ============================================
 * PRODUCTOSCONTROLLER.JS - CRUD DE PRODUCTOS
 * ============================================
 * 
 * Maneja todas las operaciones sobre la tabla "productos".
 * Recibe peticiones HTTP y las traduce en queries SQL.
 * 
 * TABLA BD: productos
 * CAMPOS: id, nombre, precio, stock, estado (boolean)
 * 
 * OPERACIONES:
 * - ListarProductos: GET todos
 * - CrearProducto: POST nuevo
 * - ActualizarProducto: PUT existente
 * - CambiarEstadoProducto: PATCH estado
 */

const db = require("../db/connection");

/**
 * FUNCIÓN: ListarProductos
 * 
 * Obtiene TODOS los productos de la BD
 * 
 * MÉTODO HTTP: GET /productos
 * 
 * @returns {Array} Lista de productos
 * 
 * EJEMPLO RESPUESTA:
 * [
 *   { id: 1, nombre: "Laptop", precio: 1200, stock: 5, estado: 1 },
 *   { id: 2, nombre: "Mouse", precio: 25, stock: 0, estado: 1 }
 * ]
 */
exports.ListarProductos = (req, res) => {
    db.query("SELECT * FROM productos", (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
};

/**
 * FUNCIÓN: CrearProducto
 * 
 * Inserta un nuevo producto en la BD
 * 
 * MÉTODO HTTP: POST /productos
 * BODY: { nombre, precio, stock }
 * 
 * FLUJO:
 * 1. Extrae datos del body
 * 2. Valida que los campos requeridos existan
 * 3. Convierte precio y stock a números
 * 4. Inserta en BD
 * 5. Devuelve ID del nuevo producto
 * 
 * NOTA: "estado" no se envía, se crea como true por defecto en BD
 * 
 * @returns { id: <numero> } ID del producto insertado
 */
exports.CrearProducto = (req, res) => {
    const { nombre, precio, stock } = req.body || {};
    
    // Validar campos requeridos
    if (!nombre || precio === undefined || stock === undefined) {
        return res.status(400).json({
            error: 'nombre, precio y stock son obligatorios'
        });
    }
    
    // Insertar en BD
    db.query(
        "INSERT INTO productos (nombre, precio, stock) VALUES (?,?,?)",
        [nombre, Number(precio), Number(stock)],
        (err, result) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json({
                message: "Producto creado exitosamente",
                id: result.insertId
            });
        }
    );
};

/**
 * FUNCIÓN: ActualizarProducto
 * 
 * Modifica un producto existente
 * 
 * MÉTODO HTTP: PUT /productos/:id
 * BODY: { nombre, precio, stock }
 * 
 * FLUJO:
 * 1. Extrae ID de la URL
 * 2. Extrae datos del body
 * 3. Valida campos requeridos
 * 4. Ejecuta UPDATE SQL
 * 5. Si no encuentra el producto → error 404
 * 
 * @param {number} id - ID del producto (desde URL)
 * @returns { message: "Producto actualizado" }
 */
exports.ActualizarProducto = (req, res) => {
    const id = req.params.id;
    const { nombre, precio, stock } = req.body || {};
    
    // Validar campos
    if (!nombre || precio === undefined || stock === undefined) {
        return res.status(400).json({
            error: 'nombre, precio y stock son obligatorios'
        });
    }
    
    // Actualizar en BD
    db.query(
        "UPDATE productos SET nombre = ?, precio = ?, stock = ? WHERE id = ?",
        [nombre, Number(precio), Number(stock), id],
        (err, result) => {
            if (err) return res.status(500).json({ error: err.message });
            
            // Si result.affectedRows === 0, significa que no hay producto con ese ID
            if (result.affectedRows === 0) {
                return res.status(404).json({ error: 'Producto no encontrado' });
            }
            
            res.json({ message: 'Producto actualizado' });
        }
    );
};

/**
 * FUNCIÓN: EliminarProducto (en realidad CAMBIAR ESTADO)
 * 
 * NO elimina el producto, solo invierte su estado (Activo ↔ Inactivo)
 * 
 * MÉTODO HTTP: PATCH /productos/:id/estado
 * 
 * FLUJO:
 * 1. Extrae ID de la URL
 * 2. Ejecuta UPDATE que invierte el estado:
 *    - Si estado = 1 (Activo) → lo pone en 0 (Inactivo)
 *    - Si estado = 0 (Inactivo) → lo pone en 1 (Activo)
 * 3. Devuelve confirmación
 * 
 * SQL: UPDATE productos SET estado = if(estado = 1, 0, 1) WHERE id = ?
 * 
 * @param {number} id - ID del producto
 * @returns { message: "Producto eliminado exitosamente" }
 */
exports.EliminarProducto = (req, res) => {
    const { id } = req.params;
    
    // Actualizar estado (invierte de 1→0 o 0→1)
    db.query(
        "UPDATE productos SET estado = if(estado = 1, 0, 1) WHERE id = ?",
        [id],
        (err) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ message: "Producto eliminado exitosamente" });
        }
    );
};