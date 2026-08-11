const express = require("express");
const router = express.Router();
const products = require("../data/products");
const { requireLoginPage } = require("../middleware/auth");

// Beranda
router.get("/", (req, res) => {
  const preview = products.getAll().slice(0, 4);
  res.render("index", {
    title: "Beranda",
    preview,
    user: req.session.user || null,
  });
});

// Daftar produk (mendukung filter ?kategori= dan ?search=)
router.get("/produk", (req, res) => {
  const { kategori, search } = req.query;
  const list = products.filterProducts({ kategori, search });
  res.render("produk", {
    title: "Produk",
    list,
    kategori: kategori || "",
    search: search || "",
    categories: products.getCategories(),
    user: req.session.user || null,
  });
});

// Detail produk (route dinamis)
router.get("/produk/:id", (req, res) => {
  const product = products.getById(req.params.id);
  res.render("produk-detail", {
    title: product ? product.name : "Produk tidak ditemukan",
    product,
    user: req.session.user || null,
  });
});

// Tanya AI
router.get("/tanya-ai", (req, res) => {
  res.render("tanya-ai", {
    title: "Tanya AI",
    user: req.session.user || null,
  });
});

// Halaman login
router.get("/login", (req, res) => {
  if (req.session && req.session.user) {
    return res.redirect("/dashboard");
  }
  res.render("login", { title: "Login", error: null, user: null });
});

// Dashboard admin (dilindungi middleware auth)
router.get("/dashboard", requireLoginPage, (req, res) => {
  res.render("dashboard", {
    title: "Dashboard",
    user: req.session.user,
  });
});

module.exports = router;
