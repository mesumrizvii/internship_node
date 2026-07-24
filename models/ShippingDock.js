const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const ShippingDock = sequelize.define('ShippingDock', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  status: {
    type: DataTypes.ENUM('0', '1'),  // 0 = inactive, 1 = active
    defaultValue: '1',
    allowNull: false,
  },
}, {
  tableName: 'shipping_dock',
  timestamps: false,
});

module.exports = ShippingDock;