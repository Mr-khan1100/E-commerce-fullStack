const productModel = require('../models/productModel');

exports.getCategories = (req, res, next) => {
  productModel.getCategories((err, rows) => {
    if (err) return next(err);
    res.json(rows);
  });
};

exports.getProducts = (req, res, next) => {
  const category = req.query.category;
  productModel.getProducts(category, (err, rows) => {
    if (err) return next(err);
    res.json(rows);
  });
};

exports.getProduct = (req, res, next) => {
  productModel.getProductById(req.params.id, (err,row)=>{
    if (err) return next(err);
    if (!row) return res.status(404).json({ error: 'Product not found' });
    res.json(row);
  });
};
