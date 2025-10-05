const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const { DB_FILE } = require('../utils/initDb');

function openDb(){
  return new sqlite3.Database(DB_FILE, (err) => {
    if (err) console.error('Failed to open DB', err);
  });
}

module.exports = { openDb };