const swaggerJsdoc = require("swagger-jsdoc");
const swaggerUi = require("swagger-ui-express");
const { env } = require("../config");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Optima AI Product Onboarding API",
      version: env.appVersion || "1.0.0",
      description: "Product onboarding service APIs for Optima AI platform",
    },
    servers: [
      {
        url: `http://localhost:${env.port}${env.apiPrefix}`,
        description: "Local development server",
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
        tenantId: {
          type: "apiKey",
          in: "header",
          name: "x-tenant-id",
        },
      },
    },
    security: [
      {
        bearerAuth: [],
        tenantId: [],
      },
    ],
  },
  apis: ["./src/modules/**/*.routes.js"],
};

const swaggerSpec = swaggerJsdoc(options);

const setupSwagger = (app) => {
  if (env.features?.swagger === false) return;

  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
};

module.exports = setupSwagger;
