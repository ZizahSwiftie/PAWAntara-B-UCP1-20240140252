const express = require("express");
const router = express.Router();
const products = require("../data/products");

// GET /api/products (read-only, fondasi REST API - CRUD penuh menyusul di Sprint 2)
router.get("/products", (req, res) => {
  const { kategori, search } = req.query;
  const data =
    kategori || search
      ? products.filterProducts({ kategori, search })
      : products.getAll();
  res.json({ status: "success", data });
});

// GET /api/products/:id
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

module.exports = router;
