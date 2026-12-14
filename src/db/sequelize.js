const {Sequelize} = require('sequelize');
const config = require('../config');

const sequelize = new Sequelize(config.db.name, config.db.user, config.db.pass, {
    host: config.db.host,
    port: config.db.port,
    dialect: 'mysql',
    dialectOptions: process.env.DB_SSL === 'true'
        ? { ssl: { minVersion: 'TLSv1.2', rejectUnauthorized: true } }
        : {}, // TODO dialectOptions a TiDB miatt
    logging: config.db.logging ? (sql) => console.log('[SQL]', sql) : true,
    define: {underscored: true}  // createdAt => created_at
});

module.exports = sequelize;


