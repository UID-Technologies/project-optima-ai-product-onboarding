const { Sequelize } = require("sequelize");
const dbConfig = require("../../config/db.config");

const sequelize = new Sequelize({
  dialect: "postgres",
  host: dbConfig.host,
  port: dbConfig.port,
  database: dbConfig.database,
  username: dbConfig.username,
  password: dbConfig.password,
  pool: dbConfig.pool,
  logging: dbConfig.logging,
  define: {
    underscored: true,
    timestamps: true,
  },
});

module.exports = sequelize;
