const express = require('express');
const router = express.Router();
const categoryController = require('../controllers/category.controller');
const { verificarToken, requiereRol } = require('../middlewares/auth.middleware');

router.get('/', categoryController.getAllCategories);
router.post('/', verificarToken, requiereRol('ADMIN'), categoryController.createCategory);
router.put('/:id', verificarToken, requiereRol('ADMIN'), categoryController.updateCategory);
router.delete('/:id', verificarToken, requiereRol('ADMIN'), categoryController.deleteCategory);

module.exports = router;
