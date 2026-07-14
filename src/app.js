const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const compression = require("compression");

const { env } = require("./config");
const routes = require("./routes");
const setupSwagger = require("./docs/swagger");

const requestIdMiddleware = require("./middleware/request-id.middleware");
const loggerMiddleware = require("./middleware/logger.middleware");
const rateLimitMiddleware = require("./middleware/rate-limit.middleware");
const exceptionMiddleware = require("./middleware/exception.middleware");
const devAuthMiddleware = require("./middleware/dev-auth.middleware");

const app = express();

app.use(helmet());
app.use(
  cors({
    origin: (origin, callback) => {
      const allowedOrigins = env.cors.origin
        .split(",")
        .map((value) => value.trim())
        .filter(Boolean);

      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error(`CORS blocked for origin: ${origin}`));
    },
    credentials: true,
  })
);
app.use(compression());
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));

setupSwagger(app);

app.use(requestIdMiddleware);
app.use(loggerMiddleware);
app.use(rateLimitMiddleware);
app.use(devAuthMiddleware);

app.use(env.apiPrefix, routes);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
    errorCode: "ROUTE_NOT_FOUND",
  });
});

app.use(exceptionMiddleware);

module.exports = app;
