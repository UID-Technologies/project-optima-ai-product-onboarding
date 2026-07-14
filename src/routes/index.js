const express = require("express");
const { successResponse } = require("../common/response/api-response");
const { env } = require("../config");

const router = express.Router();

router.get("/health", (req, res) => {
  return successResponse(res, {
    service: env.appName,
    status: "UP",
    timestamp: new Date().toISOString(),
  });
});

// Domain modules (products, schemes, clients, etc.) will be registered here.

module.exports = router;
