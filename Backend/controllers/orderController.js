const cartModel = require('../models/cartModel');
const orderModel = require('../models/orderModel');

exports.placeOrder = (req, res, next) => {
  const { cartId = 'default', firstName, lastName, address } = req.body;
  if (!firstName || !lastName || !address) return res.status(400).json({ error: 'firstName, lastName and address are required' });

  cartModel.getCartItems(cartId, (err, items)=>{
    if (err) return next(err);
    if (!items || items.length === 0) return res.status(400).json({ error: 'Cart is empty' });

    const detailed = items.map(r => ({ product: { id: r.id, name: r.name, description: r.description, price: r.price, image: r.image }, quantity: r.quantity }));
    const total = detailed.reduce((s, it) => s + it.product.price * it.quantity, 0);

    orderModel.createOrder({ firstName, lastName, address }, detailed, total, (err, orderId)=>{
      if (err) return next(err);

      cartModel.clearCart(cartId, (cErr)=>{
        if (cErr) console.error('Failed to clear cart', cErr);
        const order = { id: orderId, customer: { firstName, lastName, address }, items: detailed, total };
        console.log('NEW ORDER:', JSON.stringify(order, null, 2));
        res.json({ success: true, orderId });
      });
    });
  });
};

exports.getOrders = (req, res, next) => {
  orderModel.getOrders((err, orders) => {
    if (err) return next(err);
    res.json(orders);
  });
};

exports.getOrder = (req, res, next) => {
  const id = req.params.id;
  orderModel.getOrderById(id, (err, order) => {
    if (err) return next(err);
    if (!order) return res.status(404).json({ error: 'Order not found' });
    res.json(order);
  });
};

exports.deleteOrder = (req, res, next) => {
  const id = req.params.id;
  orderModel.deleteOrder(id, (err, changes) => {
    if (err) return next(err);
    if (!changes) return res.status(404).json({ error: 'Order not found' });
    res.json({ success: true, message: 'Order deleted' });
  });
};
