const express = require("express");
const router = express.Router();
const products = require("../data/products");

// Beranda
router.get("/", (req, res) => {
  const preview = products.getAll().slice(0, 4);
  res.render("index", {
    title: "Beranda",
    preview,
    user: null,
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
    user: null,
  });
});

// Detail produk (route dinamis)
router.get("/produk/:id", (req, res) => {
  const product = products.getById(req.params.id);
  res.render("produk-detail", {
    title: product ? product.name : "Produk tidak ditemukan",
    product,
    user: null,
  });
});

// Tanya AI (tampilan chat, logic balasan menyusul di Sprint 2)
router.get("/tanya-ai", (req, res) => {
  res.render("tanya-ai", {
    title: "Tanya AI",
    user: null,
  });
});

module.exports = router;
