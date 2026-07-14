const AppError = require("../common/errors/app-error");

const tenantMiddleware = (req, res, next) => {
  const tenantId = req.headers["x-tenant-id"];

  if (!tenantId) {
    throw new AppError("Tenant id is required", 400, "TENANT_REQUIRED");
  }

  req.tenantId = tenantId;
  next();
};

module.exports = tenantMiddleware;