const rateLimit = require("express-rate-limit");
const { security } = require("../config");

const rateLimitMiddleware = rateLimit({
  windowMs: security.rateLimit.windowMs,
  max: security.rateLimit.max,
  standardHeaders: true,
  legacyHeaders: false,
});

module.exports = rateLimitMiddleware;