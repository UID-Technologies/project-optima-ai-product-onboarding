const successResponse = (res, data = null, message = "Success", statusCode = 200) => {
  return res.status(statusCode).json({
    success: true,
    message,
    data,
  });
};

const errorResponse = (res, error) => {
  return res.status(error.statusCode || 500).json({
    success: false,
    message: error.message || "Internal server error",
    errorCode: error.errorCode || "INTERNAL_ERROR",
  });
};

module.exports = {
  successResponse,
  errorResponse,
};