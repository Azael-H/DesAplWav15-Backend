const express = require('express');
const router = express.Router();
const productController = require('../controllers/product.controller');
const { verificarToken, requiereRol } = require('../middlewares/auth.middleware');

router.get('/', productController.getAllProducts);
router.get('/:id', productController.getProductById);
router.post('/', verificarToken, requiereRol('ADMIN'), productController.createProduct);
router.put('/:id', verificarToken, requiereRol('ADMIN'), productController.updateProduct);
router.delete('/:id', verificarToken, requiereRol('ADMIN'), productController.deleteProduct);

module.exports = router;
