module.exports = {
  rateLimit: {
    windowMs: 15 * 60 * 1000,
    max: 300,
  },

  allowedHeaders: [
    "Content-Type",
    "Authorization",
    "x-tenant-id",
    "x-request-id",
  ],
};