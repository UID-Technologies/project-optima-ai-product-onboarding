require("dotenv").config();

module.exports = {
  nodeEnv: process.env.NODE_ENV || "development",
  appName: process.env.APP_NAME || "Optima AI Product Onboarding",
  appVersion: process.env.APP_VERSION || "1.0.0",
  port: Number(process.env.PORT || 4010),

  apiPrefix: process.env.API_PREFIX || "/api/v1/onboarding",

  cors: {
    origin: process.env.CORS_ORIGIN || "http://localhost:4200",
  },

  db: {
    client: process.env.DB_CLIENT || "postgres",
    host: process.env.DB_HOST || "localhost",
    port: Number(process.env.DB_PORT || 5432),
    database: process.env.DB_NAME || "optima_product_onboarding",
    user: process.env.DB_USER || "postgres",
    password: process.env.DB_PASSWORD || "postgres",
    poolMin: Number(process.env.DB_POOL_MIN || 2),
    poolMax: Number(process.env.DB_POOL_MAX || 20),
  },

  jwt: {
    secret: process.env.JWT_SECRET || "change-this-secret",
    expiresIn: process.env.JWT_EXPIRES_IN || "1d",
    refreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN || "7d",
  },

  redis: {
    host: process.env.REDIS_HOST || "localhost",
    port: Number(process.env.REDIS_PORT || 6379),
    password: process.env.REDIS_PASSWORD || "",
  },

  logging: {
    level: process.env.LOG_LEVEL || "debug",
  },

  features: {
    swagger: process.env.ENABLE_SWAGGER === "true",
    requestLogging: process.env.ENABLE_REQUEST_LOGGING === "true",
    auditLogging: process.env.ENABLE_AUDIT_LOGGING === "true",
  },
};
