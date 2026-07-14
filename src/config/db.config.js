const env = require("./env.config");

module.exports = {
  host: env.db.host,
  port: env.db.port,
  database: env.db.database,
  username: env.db.user,
  password: env.db.password,
  pool: {
    min: env.db.poolMin,
    max: env.db.poolMax,
  },
  logging: false,
};
