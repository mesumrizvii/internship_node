const sequelize = require('../config/database');
const ShippingDock = require('./ShippingDock');
const Order = require('./Order');
const Transaction = require('./Transaction');

module.exports = {
  sequelize,
  ShippingDock,
  Order,
  Transaction,
};