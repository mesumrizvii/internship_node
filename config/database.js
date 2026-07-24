const { Sequelize } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: './database.sqlite',  // SQLite file
  logging: false,                // Set to console.log to see SQL queries
});

module.exports = sequelize;