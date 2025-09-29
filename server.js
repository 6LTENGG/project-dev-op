// server.js
const express = require('express');
const cors = require('cors');
const open = (...args) => import('open').then(mod => mod.default(...args));   // ✅ import open
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// routes
const categoryRoutes = require('./routes/categories');
const menuRoutes = require('./routes/menuItems');
const tableRoutes = require('./routes/tables');
const customerRoutes = require('./routes/customers');
const orderRoutes = require('./routes/orders');
const userRoutes = require('./routes/users');
const sessionRoutes = require('./routes/sessions');
const statsRoutes = require('./routes/stats');

app.use('/api/categories', categoryRoutes);
app.use('/api/menu', menuRoutes);
app.use('/api/tables', tableRoutes);
app.use('/api/customers', customerRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/users', userRoutes);
app.use('/api/sessions', sessionRoutes);
app.use('/api/stats', statsRoutes);

app.get('/', (req, res) => {
  res.send('🍽️ Restaurant API running');
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  const url = `http://localhost:${PORT}`;
  console.log(`🚀 Server listening on ${url}`);
  
  // ✅ automatically open in default browser
  open(url);
});
