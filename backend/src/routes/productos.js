const express = require('express');
const router = express.Router();
const productosController = require('../controllers/productosController');

router.get('/', productosController.ListarProductos);
router.post('/', productosController.CrearProducto);
router.put('/:id', productosController.ActualizarProducto);
router.patch('/:id/estado', productosController.EliminarProducto);

module.exports = router;