const AppError = require("../common/errors/app-error");

const permissionMiddleware = (requiredPermission) => {
  return (req, res, next) => {
    const permissions = req.user?.permissions || [];

    if (!permissions.includes(requiredPermission)) {
      throw new AppError("Permission denied", 403, "PERMISSION_DENIED");
    }

    next();
  };
};

module.exports = permissionMiddleware;