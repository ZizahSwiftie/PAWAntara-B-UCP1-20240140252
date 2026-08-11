// Middleware custom #2: melindungi halaman dashboard & endpoint mutasi produk.

// Untuk halaman (server-rendered) -> redirect ke /login kalau belum login.
function requireLoginPage(req, res, next) {
  if (req.session && req.session.user) {
    return next();
  }
  return res.redirect("/login");
}

// Untuk REST API -> balas 401 JSON kalau belum login.
function requireLoginApi(req, res, next) {
  if (req.session && req.session.user) {
    return next();
  }
  return res.status(401).json({
    status: "error",
    message: "Unauthorized, silakan login terlebih dahulu",
  });
}

module.exports = { requireLoginPage, requireLoginApi };
