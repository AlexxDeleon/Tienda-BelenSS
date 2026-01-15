/**
 * ============================================
 * PRODUCTOSTABLE.JSX - TABLA DE PRODUCTOS
 * ============================================
 * 
 * Componente principal del dashboard.
 * Muestra tabla de productos con CRUD completo.
 * 
 * RESPONSABILIDADES:
 * - Cargar productos de BD
 * - Crear nuevos productos
 * - Editar productos existentes
 * - Cambiar estado de productos
 * - Mostrar notificaciones (snackbar)
 * 
 * ESTADOS:
 * - productos: Array de todos los productos
 * - openForm: Boolean para abrir/cerrar modal de formulario
 * - snack: Objeto con { open, message, severity }
 * - loading: Boolean para indicar carga
 * - editing: Objeto del producto en edición (null si es nuevo)
 */

import { useState, useEffect } from 'react';
import {
    Table, TableBody, TableCell, TableContainer,
    TableHead, TableRow, Paper, Button, Chip, Snackbar, Alert
} from "@mui/material";

import {
    fetchProductos, cambiarEstadoProducto, crearProducto, actualizarProducto
} from '../services/productosService';

import ProductoForm from "./productoForm";

function ProductosTable() {
    // ===== ESTADOS DEL COMPONENTE =====
    const [productos, setProductos] = useState([]); // Lista de productos
    const [openForm, setOpenForm] = useState(false); // Mostrar/ocultar modal
    const [snack, setSnack] = useState({ open: false, message: "", severity: "info" }); // Notificaciones
    const [loading, setLoading] = useState(false); // Indicador de carga
    const [editing, setEditing] = useState(null); // Producto en edición

    /**
     * FUNCIÓN: cargarProductos()
     * 
     * Obtiene todos los productos de la BD
     * 
     * FLUJO:
     * 1. Marca como cargando (loading = true)
     * 2. Llama a fetchProductos() de productosService.js
     * 3. Actualiza estado con la lista
     * 4. Captura y muestra errores en snackbar
     * 5. Marca como listo (loading = false)
     */
    const cargarProductos = async () => {
        setLoading(true);
        try {
            const data = await fetchProductos();
            setProductos(Array.isArray(data) ? data : []);
        } catch (e) {
            console.error("Error cargarProductos:", e);
            setSnack({ open: true, message: "Error cargando productos: " + e.message, severity: "error" });
        } finally {
            setLoading(false);
        }
    };

    /**
     * useEffect - CARGAR PRODUCTOS AL MONTAR
     * 
     * Se ejecuta UNA SOLA VEZ cuando el componente se monta
     * Carga todos los productos del servidor
     */
    useEffect(() => {
        cargarProductos();
    }, []);

    /**
     * FUNCIÓN: manejarCambioEstado()
     * 
     * Invierte el estado (Activo → Inactivo, Inactivo → Activo)
     * 
     * @param {number} id - ID del producto a cambiar
     * 
     * FLUJO:
     * 1. Pide confirmación al usuario
     * 2. Si cancela → sale de la función
     * 3. Si confirma → llama a cambiarEstadoProducto()
     * 4. Muestra mensaje de éxito
     * 5. Recarga la tabla
     */
    const manejarCambioEstado = async (id) => {
        const confirmar = window.confirm("¿Estás seguro de cambiar/eliminar el estado del producto?");
        if (!confirmar) return;
        try {
            await cambiarEstadoProducto(id);
            setSnack({ open: true, message: "Estado actualizado", severity: "success" });
            cargarProductos();
        } catch (e) {
            console.error("Error cambiarEstadoProducto:", e);
            setSnack({ open: true, message: "Error al cambiar estado: " + e.message, severity: "error" });
        }
    };

    const manejarEditar = (producto) => {
        setEditing(producto);
        setOpenForm(true);
    };

    const handleGuardar = async (producto) => {
        try {
            if (editing && editing.id) {
                await actualizarProducto(editing.id, producto);
                setSnack({ open:true, message: 'Producto actualizado', severity:'success' });
            } else {
                await crearProducto(producto);
                setSnack({ open:true, message: 'Producto creado', severity:'success' });
            }
            setOpenForm(false);
            setEditing(null);
            cargarProductos();
        } catch (e) {
            setSnack({ open:true, message: 'Error: ' + e.message, severity:'error' });
            throw e;
        }
    };

    return (
        <>
            <TableContainer component={Paper}>
                <Button
                    variant="contained"
                    onClick={() => setOpenForm(true)}
                    sx={{
                        m: 2,
                        py: 1,
                        px: 3,
                        fontWeight: 700,
                        borderRadius: 2,
                        background: 'linear-gradient(135deg, #1976d2, #1565c0)',
                        boxShadow: '0 8px 16px rgba(25, 118, 210, 0.3)',
                        transition: 'all 0.3s ease',
                        '&:hover': {
                            background: 'linear-gradient(135deg, #1565c0, #0d47a1)',
                            boxShadow: '0 12px 24px rgba(25, 118, 210, 0.4)',
                            transform: 'translateY(-2px)',
                        },
                    }}
                >
                    Agregar Producto
                </Button>
                <ProductoForm
                    open={openForm}
                    onClose={() => { setOpenForm(false); setEditing(null); }}
                    onSave={handleGuardar}
                    initial={editing || {}}
                />

                <Table className="tabla-productos">
                    <TableHead>
                        <TableRow>
                            <TableCell align="center">Nombre</TableCell>
                            <TableCell align="center">Precio</TableCell>
                            <TableCell align="center">Stock</TableCell>
                            <TableCell align="center">Estado</TableCell>
                            <TableCell align="center">Acciones</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {productos.map((producto) => (
                            <TableRow key={producto.id}>
                                <TableCell align="center">{producto.nombre}</TableCell>
                                <TableCell align="center">{producto.precio}</TableCell>
                                <TableCell align="center">{producto.stock}</TableCell>
                                <TableCell align="center">
                                    <Chip 
                                        label={producto.stock === 0 ? 'Sin Stock' : (producto.estado ? 'Activo' : 'Inactivo')} 
                                        color={producto.stock === 0 ? 'error' : (producto.estado ? 'success' : 'default')} 
                                    />
                                </TableCell>
                                <TableCell align="center">
                                    <div className="acciones-container">
                                        <Button variant="outlined" size="small" onClick={() => manejarCambioEstado(producto.id)}>Cambiar Estado</Button>
                                        <Button variant="outlined" size="small" onClick={() => manejarEditar(producto)}>Editar</Button>
                                    </div>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
                {productos.length === 0 && !loading && <div style={{ padding: 16 }}>No hay productos</div>}
            </TableContainer>

            {/* Sección informativa */}
            <div className="tienda-info">
                <h3>📦 Acerca de Tienda Belén</h3>
                <p>
                    <strong>Tienda Belén</strong> es un sistema integral de gestión de inventario diseñado para optimizar 
                    la administración de productos y stock. Permite a los usuarios mantener un control detallado de todos 
                    los productos disponibles, incluyendo precios, cantidades en stock y estado de disponibilidad.
                </p>
                <p>
                    <strong>Características principales:</strong>
                </p>
                <ul style={{ color: '#555', margin: '8px 0' }}>
                    <li>✅ Agregar, editar y eliminar productos de forma sencilla</li>
                    <li>✅ Control de estado de productos (Activo/Inactivo)</li>
                    <li>✅ Gestión de precios y stock en tiempo real</li>
                    <li>✅ Interfaz intuitiva y responsiva para cualquier dispositivo</li>
                    <li>✅ Sistema seguro de autenticación de usuarios</li>
                </ul>
                <p style={{ fontSize: '0.9rem', color: '#999', marginTop: '16px' }}>
                    Optimiza tus operaciones y mantén tu inventario siempre actualizado con Tienda Belén.
                </p>
            </div>

            <Snackbar open={snack.open} autoHideDuration={4000} onClose={() => setSnack({ ...snack, open: false })}>
                <Alert onClose={() => setSnack({ ...snack, open: false })} severity={snack.severity} sx={{ width: '100%' }}>
                    {snack.message}
                </Alert>
            </Snackbar>
        </>
    );
}

export default ProductosTable;