const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/orderController');

router.post('/', ctrl.placeOrder);
router.get('/', ctrl.getOrders);    
router.get('/:id', ctrl.getOrder);      
router.delete('/:id', ctrl.deleteOrder); 

module.exports = router;
