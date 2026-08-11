const express = require("express");
const router = express.Router();
const products = require("../data/products");
const users = require("../data/users");
const { requireLoginApi } = require("../middleware/auth");

/* ---------------------------- AUTH ---------------------------- */

// POST /api/login
router.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({
      status: "error",
      message: "Username dan password wajib diisi",
    });
  }

  const user = users.findByUsername(username);
  if (!user || !users.verifyPassword(user, password)) {
    return res.status(401).json({
      status: "error",
      message: "Username atau password salah",
    });
  }

  req.session.user = { id: user.id, username: user.username, role: user.role };
  res.json({ status: "success", message: "Login berhasil" });
});

// POST /api/logout
router.post("/logout", (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({
        status: "error",
        message: "Gagal logout, silakan coba lagi",
      });
    }
    res.clearCookie("connect.sid");
    res.json({ status: "success", message: "Logout berhasil" });
  });
});

/* -------------------------- PRODUCTS --------------------------- */

// GET /api/products (publik)
router.get("/products", (req, res) => {
  const { kategori, search } = req.query;
  const data =
    kategori || search
      ? products.filterProducts({ kategori, search })
      : products.getAll();
  res.json({ status: "success", data });
});

// GET /api/products/:id (publik)
router.get("/products/:id", (req, res) => {
  const product = products.getById(req.params.id);
  if (!product) {
    return res.status(404).json({
      status: "error",
      message: "Produk tidak ditemukan",
    });
  }
  res.json({ status: "success", data: product });
});

// POST /api/products (wajib login)
router.post("/products", requireLoginApi, (req, res) => {
  const { name, category, price, stock, unit, description } = req.body;

  if (!name || price === undefined || stock === undefined) {
    return res.status(400).json({
      status: "error",
      message: "Field name, price, dan stock wajib diisi",
    });
  }

  const created = products.create({ name, category, price, stock, unit, description });
  res.status(201).json({
    status: "success",
    message: "Produk ditambahkan",
    data: created,
  });
});

// PUT /api/products/:id (wajib login)
router.put("/products/:id", requireLoginApi, (req, res) => {
  const updated = products.update(req.params.id, req.body);
  if (!updated) {
    return res.status(404).json({
      status: "error",
      message: "Produk tidak ditemukan",
    });
  }
  res.json({
    status: "success",
    message: "Produk diperbarui",
    data: updated,
  });
});

// DELETE /api/products/:id (wajib login)
router.delete("/products/:id", requireLoginApi, (req, res) => {
  const deleted = products.remove(req.params.id);
  if (!deleted) {
    return res.status(404).json({
      status: "error",
      message: "Produk tidak ditemukan",
    });
  }
  res.json({ status: "success", message: "Produk dihapus" });
});

module.exports = router;
