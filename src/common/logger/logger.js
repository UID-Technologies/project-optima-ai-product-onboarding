const winston = require("winston");
const { logger } = require("../../config");

const appLogger = winston.createLogger({
  level: logger.level,
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.errors({ stack: true }),
    winston.format.json()
  ),
  transports: [new winston.transports.Console()],
});

module.exports = appLogger;