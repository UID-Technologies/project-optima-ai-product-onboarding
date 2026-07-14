const { env } = require("../config");

const devAuthMiddleware = (req, res, next) => {
  if (env.nodeEnv !== "development") {
    return next();
  }

  req.user = {
    id: "00000000-0000-0000-0000-000000000001",
    name: "Dev Onboarding Admin",
    email: "dev.onboarding@optima.local",
    roles: ["onboarding-admin"],
    permissions: [
      "onboarding.client.view",
      "onboarding.client.create",
      "onboarding.client.update",
      "onboarding.scheme.view",
      "onboarding.scheme.create",
      "onboarding.scheme.update",
      "onboarding.product.view",
      "onboarding.product.create",
      "onboarding.product.update",
      "onboarding.product_mapping.view",
      "onboarding.product_mapping.create",
      "onboarding.product_mapping.update",
      "onboarding.claim_config.view",
      "onboarding.claim_config.create",
      "onboarding.claim_config.update",
    ],
  };

  next();
};

module.exports = devAuthMiddleware;
