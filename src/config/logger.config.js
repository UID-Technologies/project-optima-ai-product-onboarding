const env = require("./env.config");

module.exports = {
  level: env.logging?.level || (env.nodeEnv === "production" ? "info" : "debug"),
};