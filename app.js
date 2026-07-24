const express = require('express');
const { sequelize } = require('./models');
const shippingDockRoutes = require('./routes/shippingDockRoutes');
const orderRoutes = require('./routes/orderRoutes');
const transactionRoutes = require('./routes/transactionRoutes');

const app = express();

// Middleware
app.use(express.json());

// Routes
app.use('/api/v1/shipping_dock', shippingDockRoutes);
app.use('/api/v1/order', orderRoutes);
app.use('/api/v1/transaction', transactionRoutes);

// Sync database and create tables
const syncDatabase = async () => {
  try {
    await sequelize.sync({ alter: true });  // Creates tables if they don't exist
    console.log('Database synced successfully');
  } catch (error) {
    console.error('Database sync failed:', error);
  }
};

syncDatabase();

module.exports = app;