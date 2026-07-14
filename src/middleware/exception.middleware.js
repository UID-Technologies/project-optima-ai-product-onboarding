const { errorResponse } = require("../common/response/api-response");
const appLogger = require("../common/logger/logger");

const exceptionMiddleware = (err, req, res, next) => {
  appLogger.error({
    requestId: req.requestId,
    message: err.message,
    stack: err.stack,
  });

  return errorResponse(res, err);
};

module.exports = exceptionMiddleware;