const appLogger = require("../common/logger/logger");

const loggerMiddleware = (req, res, next) => {
  const start = Date.now();

  res.on("finish", () => {
    appLogger.info({
      requestId: req.requestId,
      method: req.method,
      url: req.originalUrl,
      statusCode: res.statusCode,
      durationMs: Date.now() - start,
      tenantId: req.tenantId || null,
      userId: req.user?.id || null,
    });
  });

  next();
};

module.exports = loggerMiddleware;