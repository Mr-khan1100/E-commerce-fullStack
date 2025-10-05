const { openDb } = require('../config/db');

function ensureCart(cartId, cb){
  const db = openDb();
  db.run('INSERT OR IGNORE INTO carts (id) VALUES (?)', [cartId], function(err){ db.close(); cb(err); });
}

function getCartItems(cartId, cb){
  const db = openDb();
  db.all(`SELECT ci.quantity, p.* FROM cart_items ci JOIN products p ON ci.product_id = p.id WHERE ci.cart_id = ?`, [cartId], (err, rows)=>{ db.close(); cb(err, rows); });
}

function addToCart(cartId, productId, quantity, cb){
  const db = openDb();
  db.serialize(()=>{
    db.run('INSERT OR IGNORE INTO carts (id) VALUES (?)', [cartId]);
    db.get('SELECT id, quantity FROM cart_items WHERE cart_id=? AND product_id=?', [cartId, productId], (err,row)=>{
      if (err) { db.close(); return cb(err); }
      if (row){
        db.run('UPDATE cart_items SET quantity = quantity + ? WHERE id = ?', [quantity, row.id], function(uerr){ db.close(); cb(uerr); });
      } else {
        db.run('INSERT INTO cart_items (cart_id, product_id, quantity) VALUES (?, ?, ?)', [cartId, productId, quantity], function(ierr){ db.close(); cb(ierr); });
      }
    });
  });
}

function updateCartItem(cartId, productId, quantity, cb){
  const db = openDb();
  if (quantity <= 0){
    db.run('DELETE FROM cart_items WHERE cart_id=? AND product_id=?', [cartId, productId], function(err){ db.close(); cb(err); });
  } else {
    db.run('UPDATE cart_items SET quantity=? WHERE cart_id=? AND product_id=?', [quantity, cartId, productId], function(err){ db.close(); cb(err); });
  }
}

function clearCart(cartId, cb){
  const db = openDb();
  db.run('DELETE FROM cart_items WHERE cart_id=?', [cartId], function(err){ db.close(); cb(err); });
}

module.exports = { ensureCart, getCartItems, addToCart, updateCartItem, clearCart };
