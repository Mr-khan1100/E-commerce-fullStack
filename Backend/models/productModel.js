const { openDb } = require('../config/db');

function getCategories(cb){
  const db = openDb();
  db.all('SELECT name FROM categories', (err, rows)=>{ db.close(); if (err) return cb(err); cb(null, rows.map(r=>r.name)); });
}

function getProducts(category, cb){
  const db = openDb();
  if (category){
    db.all(`SELECT p.* FROM products p JOIN categories c ON p.category_id = c.id WHERE c.name = ?`, [category], (err, rows)=>{ db.close(); if (err) return cb(err); cb(null, rows); });
  } else {
    db.all('SELECT * FROM products', (err, rows)=>{ db.close(); if (err) return cb(err); cb(null, rows); });
  }
}

function getProductById(id, cb){
  const db = openDb();
  db.get('SELECT * FROM products WHERE id = ?', [id], (err, row)=>{ db.close(); if (err) return cb(err); cb(null, row); });
}

module.exports = { getCategories, getProducts, getProductById };
