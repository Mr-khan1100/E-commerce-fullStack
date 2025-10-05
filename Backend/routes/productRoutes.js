const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/productController');

router.get('/categories', ctrl.getCategories);
router.get('/products', ctrl.getProducts);
router.get('/products/:id', ctrl.getProduct);

module.exports = router;
