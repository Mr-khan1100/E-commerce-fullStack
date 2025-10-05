const { openDb } = require('../config/db');

function createOrder(customer, items, total, cb){
  const db = openDb();
  db.serialize(()=>{
    db.run('BEGIN TRANSACTION');
    db.run('INSERT INTO orders (first_name, last_name, address, total) VALUES (?, ?, ?, ?)', [customer.firstName, customer.lastName, customer.address, total], function(err){
      if (err){ db.run('ROLLBACK'); db.close(); return cb(err); }
      const orderId = this.lastID;
      const stmt = db.prepare('INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?,?,?,?)');
      for (const it of items){
        stmt.run(orderId, it.product.id, it.quantity, it.product.price);
      }
      stmt.finalize((ferr)=>{
        if (ferr){ db.run('ROLLBACK'); db.close(); return cb(ferr); }
        db.run('COMMIT', (cErr)=>{ db.close(); cb(cErr, orderId); });
      });
    });
  });
}

function getOrders(cb){
  const db = openDb();
  db.all('SELECT * FROM orders ORDER BY created_at DESC', (err, orders) => {
    if (err) { db.close(); return cb(err); }
    if (!orders || orders.length === 0) { db.close(); return cb(null, []); }

    let remaining = orders.length;
    const results = [];

    orders.forEach((order) => {
      db.all(
        `SELECT oi.quantity, oi.price, p.id as product_id, p.name, p.description, p.image
         FROM order_items oi
         JOIN products p ON oi.product_id = p.id
         WHERE oi.order_id = ?`,
        [order.id],
        (itErr, items) => {
          if (itErr) {
            db.close();
            return cb(itErr);
          }

          const detailedItems = (items || []).map(i => ({
            product: {
              id: i.product_id,
              name: i.name,
              description: i.description,
              image: i.image
            },
            quantity: i.quantity,
            price: i.price
          }));

          results.push({
            id: order.id,
            firstName: order.first_name,
            lastName: order.last_name,
            address: order.address,
            total: order.total,
            createdAt: order.created_at,
            items: detailedItems
          });

          remaining--;
          if (remaining === 0) {
            db.close();
            results.sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt));
            cb(null, results);
          }
        }
      );
    });
  });
}

function getOrderById(id, cb){
  const db = openDb();
  db.get('SELECT * FROM orders WHERE id = ?', [id], (err, order) => {
    if (err) { db.close(); return cb(err); }
    if (!order) { db.close(); return cb(null, null); }

    db.all(
      `SELECT oi.quantity, oi.price, p.id as product_id, p.name, p.description, p.image
       FROM order_items oi
       JOIN products p ON oi.product_id = p.id
       WHERE oi.order_id = ?`,
      [order.id],
      (itErr, items) => {
        db.close();
        if (itErr) return cb(itErr);
        const detailedItems = (items || []).map(i => ({
          product: {
            id: i.product_id,
            name: i.name,
            description: i.description,
            image: i.image
          },
          quantity: i.quantity,
          price: i.price
        }));
        const result = {
          id: order.id,
          firstName: order.first_name,
          lastName: order.last_name,
          address: order.address,
          total: order.total,
          createdAt: order.created_at,
          items: detailedItems
        };
        cb(null, result);
      }
    );
  });
}

function deleteOrder(id, cb){
  const db = openDb();
  db.run('DELETE FROM orders WHERE id = ?', [id], function(err){
    db.close();
    if (err) return cb(err);
    cb(null, this.changes);
  });
}

module.exports = { createOrder, getOrders, getOrderById, deleteOrder };

