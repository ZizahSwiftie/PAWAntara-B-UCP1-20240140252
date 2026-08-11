const express = require("express");
const path = require("path");

const requestLogger = require("./middleware/logger");
const pageRoutes = require("./routes/pages");
const apiRoutes = require("./routes/api");

const app = express();
const PORT = process.env.PORT || 3000;

// View engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Static assets
app.use(express.static(path.join(__dirname, "public")));

// Body parsers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Middleware custom: logger request
app.use(requestLogger);

// Routes
app.use("/", pageRoutes);
app.use("/api", apiRoutes);

// 404 handler untuk halaman yang tidak ditemukan
app.use((req, res) => {
  res.status(404).render("404", { title: "Halaman tidak ditemukan", user: null });
});

app.listen(PORT, () => {
  console.log(`Toko Sembako Ariesta jalan di http://localhost:${PORT}`);
});
