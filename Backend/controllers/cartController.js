const cartModel = require('../models/cartModel');

exports.getCart = (req, res, next) => {
  const cartId = req.query.cartId || 'default';
  cartModel.ensureCart(cartId, (err)=>{
    if (err) return next(err);
    cartModel.getCartItems(cartId, (err, rows)=>{
      if (err) return next(err);
      const detailed = rows.map(r => ({ product: { id: r.id, name: r.name, description: r.description, price: r.price, image: r.image }, quantity: r.quantity }));
      res.json(detailed);
    });
  });
};

exports.addToCart = (req, res, next) => {
  const { cartId = 'default', productId, quantity = 1 } = req.body;
  if (!productId) return res.status(400).json({ error: 'productId required' });
  cartModel.addToCart(cartId, productId, Number(quantity), (err)=>{
    if (err) return next(err);
    res.json({ success: true });
  });
};

exports.updateCart = (req, res, next) => {
  const { cartId = 'default', productId, quantity } = req.body;
  if (!productId) return res.status(400).json({ error: 'productId required' });
  cartModel.updateCartItem(cartId, productId, Number(quantity), (err)=>{
    if (err) return next(err);
    res.json({ success: true });
  });
};

exports.deleteFromCart = (req, res, next) => {
  const cartId = req.query.cartId || 'default';
  const productId = Number(req.params.productId);
  cartModel.updateCartItem(cartId, productId, 0, (err)=>{
    if (err) return next(err);
    res.json({ success: true });
  });
};
