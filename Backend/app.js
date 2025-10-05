const express = require('express');
const cors = require('cors');
const path = require('path');
const { init } = require('./utils/initDb');

const productRoutes = require('./routes/productRoutes');
const cartRoutes = require('./routes/cartRoutes');
const orderRoutes = require('./routes/orderRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();
app.use(cors());
app.use(express.json());

// static public
// app.use('/public', express.static(path.join(__dirname, 'public')));

// mount APIs
app.use('/api', productRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/order', orderRoutes);

app.get('/api/health', (req,res)=>res.json({ ok: true }));

app.use(errorHandler);

const PORT = process.env.PORT || 5000;

// initialize DB, then start server
init().then(()=>{
  app.listen(PORT, ()=>console.log(`Server running on port ${PORT}`));
}).catch(err => {
  console.error('Failed to initialize DB:', err);
  process.exit(1);
});
