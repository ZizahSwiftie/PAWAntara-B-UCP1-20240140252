// Middleware custom #1: mencatat method, endpoint, dan waktu setiap request.
function requestLogger(req, res, next) {
  const now = new Date().toISOString();
  console.log(`[${now}] ${req.method} ${req.originalUrl}`);
  next();
}

module.exports = requestLogger;
