const AppError = require("../common/errors/app-error");

const validationMiddleware = (schema) => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true,
    });

    if (error) {
      const message = error.details.map((item) => item.message).join(", ");
      throw new AppError(message, 400, "VALIDATION_ERROR");
    }

    req.body = value;
    next();
  };
};

module.exports = validationMiddleware;