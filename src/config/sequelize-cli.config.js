require("dotenv").config();

const dbConfig = require("./db.config");

module.exports = {
  development: dbConfig,
  production: dbConfig,
  test: dbConfig,
};
