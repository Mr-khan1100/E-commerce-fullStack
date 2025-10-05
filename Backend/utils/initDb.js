const fs = require('fs');
const path = require('path');
const sqlite3 = require('sqlite3').verbose();

const DATA_DIR = path.join(__dirname, '..', 'data');
const DB_FILE = path.join(DATA_DIR, 'database.sqlite');
const SCHEMA_FILE = path.join(__dirname, '..', 'schema.sql');

const SCHEMA = `
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS categories (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS products (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  description TEXT,
  price REAL NOT NULL,
  image TEXT,
  category_id INTEGER,
  FOREIGN KEY (category_id) REFERENCES categories(id)
);

CREATE TABLE IF NOT EXISTS carts (
  id TEXT PRIMARY KEY,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS cart_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  cart_id TEXT NOT NULL,
  product_id INTEGER NOT NULL,
  quantity INTEGER NOT NULL DEFAULT 1,
  FOREIGN KEY (product_id) REFERENCES products(id),
  FOREIGN KEY (cart_id) REFERENCES carts(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS orders (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  address TEXT NOT NULL,
  total REAL NOT NULL,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS order_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  order_id INTEGER NOT NULL,
  product_id INTEGER NOT NULL,
  quantity INTEGER NOT NULL,
  price REAL NOT NULL,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id)
);
`;

const SEED = `
INSERT OR IGNORE INTO categories (id, name) VALUES (1, 'Electronics'), (2, 'Clothing'), (3, 'Books');

INSERT OR IGNORE INTO products (id, name, description, price, image, category_id) VALUES
  (1, 'Smartphone', 'Modern smartphone', 699.00, 'https://images.unsplash.com/photo-1642407032203-cc04c9a68381?q=80&w=676&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 1),
  (2, 'Laptop', 'Lightweight laptop', 1299.00, 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 1),
  (3, 'T-Shirt', '100% cotton tee', 19.99, 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?q=80&w=715&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 2),
  (4, 'Jeans', 'Slim fit jeans', 49.99, 'https://images.unsplash.com/photo-1637069585336-827b298fe84a?q=80&w=1373&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 2),
  (5, 'Novel', 'Bestselling novel', 14.99, 'https://images.unsplash.com/photo-1595123336219-5eedd543bc4a?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 3);
`;

function ensureDataDir(){
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
}

function writeSchemaFile(){
  if (!fs.existsSync(SCHEMA_FILE)){
    fs.writeFileSync(SCHEMA_FILE, SCHEMA);
    console.log('Wrote schema.sql');
  } else {
    // optionally: overwrite if you prefer
    // fs.writeFileSync(SCHEMA_FILE, SCHEMA);
  }
}

function runMigrations(){
  return new Promise((resolve, reject) => {
    ensureDataDir();
    const db = new sqlite3.Database(DB_FILE, (err) => {
      if (err) return reject(err);
      db.exec(SCHEMA, (err) => {
        if (err) { db.close(); return reject(err); }
        db.exec(SEED, (err2) => {
          db.close();
          if (err2) return reject(err2);
          return resolve();
        });
      });
    });
  });
}

async function init(){
  try{
    writeSchemaFile();
    await runMigrations();
    console.log('Database initialized.');
  }catch(err){
    console.error('DB init error:', err);
    throw err;
  }
}

module.exports = { init, DB_FILE };